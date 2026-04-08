import { AppAccessMode } from "@/types/current-app-context";
import type { ReactNode } from "react";

export type AppNavItem = {
  label: string;
  href: string;
  icon?: ReactNode;
  badge?: string;
  disabled?: boolean;
  requiredPermissions?: string[];
  requiredRoles?: string[];
  accessModes?: AppAccessMode[];
  requiresOrganization?: boolean;
  children?: AppNavItem[];
};
