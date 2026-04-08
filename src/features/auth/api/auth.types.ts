export type LoginRequest = {
  email: string;
  password: string;
  rememberMe?: boolean;
};

export type LoginResponse = {
  accessToken?: string;
  refreshToken?: string;
};

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export type ForgotPasswordRequest = {
  email: string;
};

export type ResetPasswordRequest = {
  token: string;
  email?: string;
  password: string;
  confirmPassword: string;
};

export type CurrentUserDto = {
  id: string;
  email: string;
  fullName?: string;

  // 🔐 authorization
  roles: string[];
  permissions: string[];

  // 🏢 multiTenant / org context
  organizations: Array<{
    id: string;
    name: string;
    multiTenantSlug?: string;
  }>;

  // 🎯 active context (VERY important)
  activeOrganizationId?: string;
  activeMultiTenantSlug?: string;

  // 👤 optional client context
  clientProfileId?: string;

  // 🧠 optional flags (nice for UI)
  isPlatformUser?: boolean;
};
