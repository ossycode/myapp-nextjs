/* eslint-disable @typescript-eslint/no-explicit-any */
import { MutationCache, QueryCache, QueryClient } from "@tanstack/react-query";
import { is401, isNetworkDown } from "./query-errors";
import { authEvents } from "../events/auth-events";

export function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 30_000,
        refetchOnWindowFocus: false,
        retry: (failureCount, error: any) => {
          if (is401(error)) return false;
          if (isNetworkDown(error)) return false;
          return failureCount < 2;
        },
        retryDelay: (attempt) => Math.min(500 * 2 ** attempt, 2000), // 500ms, 1s, 2s cap
      },

      mutations: {
        retry: false,
      },
    },
    queryCache: new QueryCache({
      onError: (error) => {
        if (is401(error)) authEvents.emitUnauthorized();
      },
    }),
    mutationCache: new MutationCache({
      onError: (error) => {
        if (is401(error)) authEvents.emitUnauthorized();
      },
    }),
  });
}
