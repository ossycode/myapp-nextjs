export type AppPermission = string;
export type AppRole = string;

export type ResolvedAccess = {
  permissions: AppPermission[];
  roles: AppRole[];
};
