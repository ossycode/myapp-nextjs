import { QueryClient } from "@tanstack/react-query";

export type InvalidateTarget<TVariables, TData> =
  | readonly unknown[]
  | ((args: {
      variables: TVariables;
      data: TData;
    }) => readonly unknown[] | undefined);

export type MaybePromise<T> = T | Promise<T>;

export type MutationContext<TData, TVariables> = {
  qc: QueryClient;
  data: TData;
  variables: TVariables;
};

export type AppQueryMeta = {
  excludeFromGlobalLoader?: boolean;
  requiresAuth?: boolean;
  multiTenantAware?: boolean;
};
