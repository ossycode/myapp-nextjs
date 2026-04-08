export const authConfig = {
  enableRefreshOn401: true,
  refreshPath: "/api/auth/refresh",
  pages: {
    login: "/login",
    register: "/register",
    forgotPassword: "/forgot-password",
  },
  cookies: {
    accessToken: "ACCESS_TOKEN",
    refreshToken: "REFRESH_TOKEN",
    tenantSlug: "TENANT_SLUG",
    signupSession: "SIGNUP_SESSION",
  },
} as const;
