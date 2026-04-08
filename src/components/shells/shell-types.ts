import { ReactNode } from "react";

export type NavItem = {
  label: string;
  href: string;
  icon?: ReactNode;
  badge?: string;
  disabled?: boolean;
  external?: boolean;
};

export type ShellBranding = {
  appName: string;
  logo?: ReactNode;
  logoText?: string;
};

export type BreadcrumbItem = {
  label: string;
  href: string;
};
