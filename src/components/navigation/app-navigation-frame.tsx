"use client";

import * as React from "react";
import { AppShell } from "@/components/shells/app-shell";
import { MobileSidebarDrawer } from "@/components/navigation/mobile-sidebar-drawer";
import { MobileSidebarToggle } from "@/components/navigation/mobile-sidebar-toggle";
import { AppNavSection } from "@/config/navigation";
import { SidebarProvider } from "@/contexts/sidebar-context";
import { AppSidebarShell } from "../shells/app-sidebar-shell";
import { AppSidebar } from "../app/app-sidebar";

type AppChromeProps = {
  branding: {
    appName: string;
    logoText?: string;
  };
  sections: AppNavSection[];
  children: React.ReactNode;
  breadcrumbs?: React.ReactNode;
  pageActions?: React.ReactNode;
  headerStart?: React.ReactNode;
  headerEnd?: React.ReactNode;
};

export function AppChrome({
  branding,
  sections,
  children,
  breadcrumbs,
  pageActions,
  headerStart,
  headerEnd,
}: AppChromeProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <SidebarProvider>
      <MobileSidebarDrawer
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        logoText={branding.logoText ?? branding.appName}
        sections={sections}
      />

      <AppShell
        branding={branding}
        mobileSidebarToggle={
          <MobileSidebarToggle onClick={() => setMobileOpen(true)} />
        }
        sidebar={
          <AppSidebarShell logoText={branding.logoText ?? branding.appName}>
            <AppSidebar sections={sections} />
          </AppSidebarShell>
        }
        breadcrumbs={breadcrumbs}
        pageActions={pageActions}
        headerStart={headerStart}
        headerEnd={headerEnd}
      >
        {children}
      </AppShell>
    </SidebarProvider>
  );
}
