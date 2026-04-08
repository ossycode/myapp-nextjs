import { createAppQueryOptions } from "@/lib/react-query/create-query-options";
import { healthKeys } from "./health.keys";

export const healthQueries = {
  backend: (enabled = false) =>
    createAppQueryOptions({
      queryKey: healthKeys.backend(),
      queryFn: async () => {
        // await healthApi.check();
        return true;
      },
      enabled,
      staleTime: 15_000,
      placeholderData: undefined,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      retry: (failureCount, err: any) => {
        const isNetwork = !err?.response;
        return isNetwork ? false : failureCount < 1;
      },
      meta: {
        excludeFromGlobalLoader: true,
        requiresAuth: false,
        multiTenantAware: false,
      },
    }),
};
