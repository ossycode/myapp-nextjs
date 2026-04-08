import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { authQueries } from "../auth.queries";
import { authMutations } from "../auth.mutations";

export function useCurrentUser() {
  return useQuery(authQueries.me());
}

export function useEmailAvailability(email: string) {
  return useQuery(authQueries.emailAvailability(email));
}

export function useLoginMutation() {
  const qc = useQueryClient();
  return useMutation(authMutations.login(qc));
}

export function useRegisterMutation() {
  const qc = useQueryClient();
  return useMutation(authMutations.register(qc));
}

export function useLogoutMutation() {
  const qc = useQueryClient();
  return useMutation(authMutations.logout(qc));
}

export function useForgotPasswordMutation() {
  const qc = useQueryClient();
  return useMutation(authMutations.forgotPassword(qc));
}

export function useResetPasswordMutation() {
  const qc = useQueryClient();
  return useMutation(authMutations.resetPassword(qc));
}
