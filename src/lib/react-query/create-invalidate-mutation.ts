import { mutationOptions, QueryClient } from "@tanstack/react-query";
import { InvalidateTarget } from "./type";

export function createInvalidateMutation<
  TVariables,
  TData,
  TError = unknown,
>(args: {
  mutationFn: (variables: TVariables) => Promise<TData>;
  invalidate?: InvalidateTarget<TVariables, TData>[];
  onSuccess?: (ctx: {
    qc: QueryClient;
    data: TData;
    variables: TVariables;
  }) => Promise<void> | void;
}) {
  return (
    qc: QueryClient,
    overrides?: {
      onSuccess?: (data: TData, variables: TVariables) => Promise<void> | void;
    },
  ) =>
    mutationOptions<TData, TError, TVariables>({
      mutationFn: args.mutationFn,
      onSuccess: async (data, variables) => {
        for (const target of args.invalidate ?? []) {
          const queryKey =
            typeof target === "function" ? target({ variables, data }) : target;

          await qc.invalidateQueries({ queryKey });
        }

        await args.onSuccess?.({ qc, data, variables });
        await overrides?.onSuccess?.(data, variables);
      },
    });
}

// EAMPLE USAGE
// export const authMutations = {
//   login: createInvalidateMutation({
//     mutationFn: authApi.login,
//     invalidate: [authKeys.me()],
//   }),

//   register: createInvalidateMutation({
//     mutationFn: authApi.register,
//     invalidate: [authKeys.me()],
//   }),
// };

// HOOKS
// export function useLogin(opts?: { onSuccess?: () => void }) {
//   const qc = createQueryClient();

//   return useMutation(
//     authMutations.login(qc, {
//       onSuccess: () => {
//         opts?.onSuccess?.();
//       },
//     })
//   );
// }
