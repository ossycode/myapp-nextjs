import { AppAccessMode } from "@/types/current-app-context";
import type { AppNavItem } from "./navigation-types";

type FilterNavArgs = {
  items: AppNavItem[];
  permissions: string[];
  roles: string[];
  accessMode: AppAccessMode;
  hasOrganizationContext: boolean;
};

function hasAllPermissions(
  requiredPermissions: string[] | undefined,
  grantedPermissions: string[],
) {
  if (!requiredPermissions?.length) return true;
  return requiredPermissions.every((permission) =>
    grantedPermissions.includes(permission),
  );
}

function hasAnyRequiredRole(
  requiredRoles: string[] | undefined,
  grantedRoles: string[],
) {
  if (!requiredRoles?.length) return true;
  return requiredRoles.some((role) => grantedRoles.includes(role));
}

export function filterNavigationItems({
  items,
  permissions,
  roles,
  accessMode,
  hasOrganizationContext,
}: FilterNavArgs): AppNavItem[] {
  return items
    .filter((item) => {
      if (item.accessModes?.length && !item.accessModes.includes(accessMode)) {
        return false;
      }

      if (item.requiresOrganization && !hasOrganizationContext) {
        return false;
      }

      if (!hasAllPermissions(item.requiredPermissions, permissions)) {
        return false;
      }

      if (!hasAnyRequiredRole(item.requiredRoles, roles)) {
        return false;
      }

      return true;
    })
    .map((item) => ({
      ...item,
      children: item.children
        ? filterNavigationItems({
            items: item.children,
            permissions,
            roles,
            accessMode,
            hasOrganizationContext,
          })
        : undefined,
    }))
    .filter((item) => !item.children || item.children.length > 0);
}
