import {
  queryOptions,
  type QueryKey,
  type UseQueryOptions,
} from "@tanstack/react-query";
import { AppQueryMeta } from "./type";

type AppQueryFactoryOptions<
  TQueryFnData,
  TError,
  TData,
  TQueryKey extends QueryKey,
> = Omit<
  UseQueryOptions<TQueryFnData, TError, TData, TQueryKey>,
  "queryKey" | "queryFn"
> & {
  queryKey: TQueryKey;
  queryFn: () => Promise<TQueryFnData>;
  meta?: AppQueryMeta;
};

export function createAppQueryOptions<
  TQueryFnData,
  TError = Error,
  TData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
>(options: AppQueryFactoryOptions<TQueryFnData, TError, TData, TQueryKey>) {
  return queryOptions({
    staleTime: 30_000,
    retry: 1,
    placeholderData: (previousData) => previousData,
    throwOnError: false,
    meta: {
      excludeFromGlobalLoader: false,
      requiresAuth: false,
      multiTenantAware: false,
      ...(options.meta ?? {}),
    },
    ...options,
  });
}
