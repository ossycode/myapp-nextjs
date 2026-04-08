export const apiEndpoints = {
  auth: {
    login: "/api/auth/login",
    refresh: "/api/auth/refresh",
    logout: "/api/auth/logout",
    me: "/api/users/me",
    forgotPassword: "/api/auth/forgot-password",
    resetPassword: "/api/auth/reset-password",
    emailAvailability: "/api/auth/email-availability",
    register: "/api/auth/register",
  },

  users: {
    me: "/api/users/me",
    byId: (userId: string) => `/api/users/${userId}`,
    avatar: (userId: string) => `/api/users/${userId}/avatar`,
  },

  roles: {
    list: "/api/internal/admin/roles",
    byId: (roleId: string) => `/api/internal/admin/roles/${roleId}`,
    permissions: (roleId: string) =>
      `/api/internal/admin/roles/${roleId}/permissions`,
  },

  adminUsers: {
    list: "/api/internal/admin/users",
    byId: (userId: string) => `/api/internal/admin/users/${userId}`,
    invite: "/api/internal/admin/users/invite",
    lock: (userId: string) => `/api/internal/admin/users/${userId}/lock`,
    unlock: (userId: string) => `/api/internal/admin/users/${userId}/unlock`,
    verifyEmail: (userId: string) =>
      `/api/internal/admin/users/${userId}/verify-email`,
    disable2fa: (userId: string) =>
      `/api/internal/admin/users/${userId}/disable-2fa`,
    sendPasswordReset: (userId: string) =>
      `/api/internal/admin/users/${userId}/send-password-reset`,
  },

  jobs: {
    list: "/api/internal/admin/jobs",
    byId: (jobId: string) => `/api/internal/admin/jobs/${jobId}`,
    trigger: (jobId: string) => `/api/internal/admin/jobs/${jobId}/trigger`,
    pause: (jobId: string) => `/api/internal/admin/jobs/${jobId}/pause`,
    resume: (jobId: string) => `/api/internal/admin/jobs/${jobId}/resume`,
    remove: (jobId: string) => `/api/internal/admin/jobs/${jobId}`,
    restore: "/api/internal/admin/jobs/restore",
  },
} as const;
