import { NavItem } from "@/components/shells/shell-types";
import { appConfig } from "./app.config";

export const marketingNav: NavItem[] = [
  { label: "Features", href: "/#features" },
  { label: "Pricing", href: "/#pricing" },
  { label: "About", href: "/#about" },
];

export const appNav: NavItem[] = [
  { label: "Dashboard", href: `${appConfig.urls.appBasePath}` },
  { label: "Projects", href: `${appConfig.urls.appBasePath}/projects` },
  { label: "Settings", href: `${appConfig.urls.appBasePath}/settings` },
];

export type AppNavSection = {
  title: string;
  items: NavItem[];
};

// export const appNav: AppNavItem[] = [
//   {
//     label: "Dashboard",
//     href: RouteId.APP,
//     icon: <LayoutDashboard className="h-4 w-4" />,
//     accessModes: ["internal", "platform"],
//   },
//   {
//     label: "Organizations",
//     href: "/app/organizations",
//     icon: <Users className="h-4 w-4" />,
//     accessModes: ["platform"],
//     requiredPermissions: ["organizations.read"],
//   },
//   {
//     label: "Security",
//     href: "/app/security",
//     icon: <Shield className="h-4 w-4" />,
//     accessModes: ["internal", "platform"],
//     requiredRoles: ["admin", "manager"],
//   },
//   {
//     label: "Settings",
//     href: "/app/settings",
//     icon: <Settings className="h-4 w-4" />,
//     requiresOrganization: true,
//     requiredPermissions: ["settings.read"],
//   },
// ];

export const portalNav: NavItem[] = [
  { label: "Home", href: `${appConfig.urls.portalBasePath}` },
  { label: "Documents", href: `${appConfig.urls.portalBasePath}/documents` },
  { label: "Support", href: `${appConfig.urls.portalBasePath}/support` },
];
