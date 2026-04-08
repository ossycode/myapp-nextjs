import {
  BriefcaseBusiness,
  ChartColumnBig,
  FolderKanban,
  Settings,
  Shield,
  Users,
} from "lucide-react";
import { AppNavSection } from "./navigation";

export const appNavSections: AppNavSection[] = [
  {
    title: "Overview",
    items: [
      {
        label: "Dashboard",
        href: "/app",
        icon: <ChartColumnBig className="h-4 w-4" />,
      },
      {
        label: "Projects",
        href: "/app/projects",
        icon: <FolderKanban className="h-4 w-4" />,
      },
      {
        label: "Clients",
        href: "/app/clients",
        icon: <Users className="h-4 w-4" />,
      },
    ],
  },
  {
    title: "Workspace",
    items: [
      {
        label: "Operations",
        href: "/app/operations",
        icon: <BriefcaseBusiness className="h-4 w-4" />,
      },
      {
        label: "Security",
        href: "/app/security",
        icon: <Shield className="h-4 w-4" />,
        badge: "2",
      },
      {
        label: "Settings",
        href: "/app/settings",
        icon: <Settings className="h-4 w-4" />,
      },
    ],
  },
];
