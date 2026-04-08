import { cookies, headers } from "next/headers";
import { envConfig } from "@/config/env.config";
import { ApiError } from "./api-error";
import { firstValidationError, isProblemDetails } from "./problem-details";

export type ServerRequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  headers?: Record<string, string>;
  cache?: RequestCache;
  next?: NextFetchRequestConfig;
};

function extractServerError(status: number, data: unknown) {
  const message =
    (isProblemDetails(data) && (data.detail || data.title)) ||
    (isProblemDetails(data) &&
      data.errors &&
      firstValidationError(data.errors)) ||
    (Array.isArray(data) && typeof data[0] === "string" && data[0]) ||
    (typeof data === "string" && data) ||
    `Request failed (${status})`;

  return new ApiError(message, status, data);
}

function joinUrl(baseUrl: string, path: string) {
  return `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`;
}

export async function serverRequest<T>(
  path: string,
  options: ServerRequestOptions = {},
): Promise<T> {
  const cookieStore = await cookies();
  const headerStore = await headers();

  const cookieHeader = cookieStore.toString();
  const tenantHeader = headerStore.get("x-organization-id");

  const requestHeaders: Record<string, string> = {
    Accept: "application/json",
    ...options.headers,
  };

  if (cookieHeader) {
    requestHeaders.Cookie = cookieHeader;
  }

  if (tenantHeader && !requestHeaders["X-Organization-Id"]) {
    requestHeaders["X-Organization-Id"] = tenantHeader;
  }

  const hasBody = options.body !== undefined && options.body !== null;

  if (hasBody) {
    requestHeaders["Content-Type"] = "application/json";
  }

  const response = await fetch(joinUrl(envConfig.apiBaseUrl, path), {
    method: options.method ?? "GET",
    headers: requestHeaders,
    body: hasBody ? JSON.stringify(options.body) : undefined,
    cache: options.cache ?? "no-store",
    next: options.next,
    credentials: "include",
  });

  const contentType = response.headers.get("content-type") ?? "";
  const isJson = contentType.includes("application/json");

  const payload = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    throw extractServerError(response.status, payload);
  }

  return payload as T;
}

export async function serverGet<T>(
  path: string,
  options?: Omit<ServerRequestOptions, "method" | "body">,
) {
  return serverRequest<T>(path, {
    ...options,
    method: "GET",
  });
}

export async function serverPost<TResponse, TBody = unknown>(
  path: string,
  body?: TBody,
  options?: Omit<ServerRequestOptions, "method" | "body">,
) {
  return serverRequest<TResponse>(path, {
    ...options,
    method: "POST",
    body,
  });
}

export async function serverPut<TResponse, TBody = unknown>(
  path: string,
  body?: TBody,
  options?: Omit<ServerRequestOptions, "method" | "body">,
) {
  return serverRequest<TResponse>(path, {
    ...options,
    method: "PUT",
    body,
  });
}

export async function serverPatch<TResponse, TBody = unknown>(
  path: string,
  body?: TBody,
  options?: Omit<ServerRequestOptions, "method" | "body">,
) {
  return serverRequest<TResponse>(path, {
    ...options,
    method: "PATCH",
    body,
  });
}

export async function serverDelete<TResponse = void>(
  path: string,
  options?: Omit<ServerRequestOptions, "method" | "body">,
) {
  return serverRequest<TResponse>(path, {
    ...options,
    method: "DELETE",
  });
}
