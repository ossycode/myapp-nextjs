import { apiGet, apiPost } from "@/lib/api/request-helpers";
import {
  CurrentUserDto,
  ForgotPasswordRequest,
  LoginRequest,
  RegisterRequest,
  ResetPasswordRequest,
} from "./auth.types";
import { apiEndpoints } from "@/lib/api/endpoints";

export const authApi = {
  me: () => apiGet<CurrentUserDto>(apiEndpoints.auth.me),

  login: (body: LoginRequest) =>
    apiPost<void, LoginRequest>(apiEndpoints.auth.login, body),

  register: (body: RegisterRequest) =>
    apiPost<void, RegisterRequest>(apiEndpoints.auth.register, body),

  logout: () => apiPost<void>(apiEndpoints.auth.logout),

  forgotPassword: (body: ForgotPasswordRequest) =>
    apiPost<void, ForgotPasswordRequest>(
      apiEndpoints.auth.forgotPassword,
      body,
    ),

  resetPassword: (body: ResetPasswordRequest) =>
    apiPost<void, ResetPasswordRequest>(apiEndpoints.auth.resetPassword, body),

  emailAvailability: async ({ email }: { email: string }) => {
    return apiGet<{ available: boolean }>(apiEndpoints.auth.emailAvailability, {
      params: { email },
    });
  },
};
