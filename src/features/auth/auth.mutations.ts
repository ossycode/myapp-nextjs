import { createInvalidateMutation } from "@/lib/react-query/create-invalidate-mutation";
import { QueryClient } from "@tanstack/react-query";
import {
  ForgotPasswordRequest,
  LoginRequest,
  RegisterRequest,
  ResetPasswordRequest,
} from "./api/auth.types";
import { authApi } from "./api/auth.api";
import { authKeys } from "./query-keys";

export const authMutations = {
  login: (qc: QueryClient) =>
    createInvalidateMutation<LoginRequest, void>({
      mutationFn: authApi.login,
      invalidate: [authKeys.me()],
    })(qc),

  register: (_qc: QueryClient) =>
    createInvalidateMutation<RegisterRequest, void>({
      mutationFn: authApi.register,
    })(_qc),

  logout: (qc: QueryClient) =>
    createInvalidateMutation<void, void>({
      mutationFn: authApi.logout,
      invalidate: [authKeys.me()],
      onSuccess: async ({ qc }) => {
        await qc.removeQueries({ queryKey: authKeys.me() });
      },
    })(qc),

  forgotPassword: (_qc: QueryClient) =>
    createInvalidateMutation<ForgotPasswordRequest, void>({
      mutationFn: authApi.forgotPassword,
    })(_qc),

  resetPassword: (_qc: QueryClient) =>
    createInvalidateMutation<ResetPasswordRequest, void>({
      mutationFn: authApi.resetPassword,
    })(_qc),
};
