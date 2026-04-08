import axios, {
  AxiosError,
  AxiosInstance,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from "axios";
import qs from "qs";
import { ApiError } from "./api-error";
import { extractApiError, isNetworkError } from "./extract-api-error";

export type BrowserApiClientOptions = {
  baseURL: string;
  withCredentials?: boolean;
  defaultHeaders?: Record<string, string>;
  refresh?: {
    enabled: boolean;
    endpoint: string;
  };
  onUnauthorized?: () => void | Promise<void>;
  onBackendDown?: () => void;
  shouldBypassRefresh?: (url: string, error: AxiosError) => boolean;
  getTenantHeaderValue?: () => string | null | undefined;
  orgHeaderName?: string;
  onRequest?: (
    config: InternalAxiosRequestConfig,
  ) => InternalAxiosRequestConfig | Promise<InternalAxiosRequestConfig>;
};

type RetryableRequestConfig = AxiosRequestConfig & {
  _retry?: boolean;
};

type PendingRequest = {
  resolve: () => void;
  reject: (reason?: unknown) => void;
};

export function createBrowserApiClient(
  options: BrowserApiClientOptions,
): AxiosInstance {
  let isRefreshing = false;
  let queue: PendingRequest[] = [];

  const resolveQueue = () => {
    queue.forEach((item) => item.resolve());
    queue = [];
  };

  const rejectQueue = (error: unknown) => {
    queue.forEach((item) => item.reject(error));
    queue = [];
  };

  const defaultHeaders = {
    Accept: "application/json",
    ...options.defaultHeaders,
  };

  const client = axios.create({
    baseURL: options.baseURL,
    withCredentials: options.withCredentials ?? true,
    headers: defaultHeaders,
    paramsSerializer: (params) =>
      qs.stringify(params, {
        arrayFormat: "indices",
        indices: true,
        encode: true,
        encodeValuesOnly: true,
        skipNulls: true,
        allowDots: true,
      }),
  });

  const bare = axios.create({
    baseURL: options.baseURL,
    withCredentials: options.withCredentials ?? true,
    headers: defaultHeaders,
  });

  client.interceptors.request.use(async (config) => {
    if (options.getTenantHeaderValue && options.orgHeaderName) {
      const multiTenantValue = options.getTenantHeaderValue();
      if (multiTenantValue) {
        config.headers = config.headers ?? {};
        config.headers[options.orgHeaderName] = multiTenantValue;
      }
    }

    if (options.onRequest) {
      return await options.onRequest(config);
    }

    return config;
  });

  client.interceptors.response.use(
    (response) => response,
    async (error: AxiosError) => {
      const originalRequest = error.config as
        | RetryableRequestConfig
        | undefined;
      const status = error.response?.status;
      const url = String(error.config?.url ?? "");

      if (options.shouldBypassRefresh?.(url, error)) {
        const normalized = extractApiError(error);
        throw new ApiError(
          normalized.message,
          normalized.status,
          normalized.payload,
        );
      }

      if (
        options.refresh?.enabled &&
        originalRequest &&
        status === 401 &&
        !originalRequest._retry
      ) {
        originalRequest._retry = true;

        if (isRefreshing) {
          await new Promise<void>((resolve, reject) => {
            queue.push({ resolve, reject });
          });

          return client(originalRequest);
        }

        isRefreshing = true;

        try {
          await bare.post(options.refresh.endpoint);
          resolveQueue();
          return client(originalRequest);
        } catch (refreshError) {
          rejectQueue(refreshError);

          const normalized = extractApiError(refreshError);

          if (normalized.status === 401) {
            await options.onUnauthorized?.();
          }

          throw new ApiError(
            normalized.message,
            normalized.status,
            normalized.payload,
          );
        } finally {
          isRefreshing = false;
        }
      }

      if (isNetworkError(error)) {
        options.onBackendDown?.();
        throw new ApiError("Backend unreachable");
      }

      const normalized = extractApiError(error);
      throw new ApiError(
        normalized.message,
        normalized.status,
        normalized.payload,
      );
    },
  );

  return client;
}
