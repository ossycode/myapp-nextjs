import { createAppQueryOptions } from "@/lib/react-query/create-query-options";
import { authKeys } from "./query-keys";
import { authApi } from "./api/auth.api";

export const authQueries = {
  me: () =>
    createAppQueryOptions({
      queryKey: authKeys.me(),
      queryFn: () => authApi.me(),
      staleTime: 60_000,
      meta: {
        requiresAuth: true,
      },
    }),
  emailAvailability: (email: string) =>
    createAppQueryOptions({
      queryKey: authKeys.emailAvailability(email),
      queryFn: () => authApi.emailAvailability({ email }),
      enabled: !!email,
      meta: {
        loaderBehavior: "none",
      },
    }),
};
