import type { ReactNode } from "react";

// import type { ShellBranding } from "./shell-types";
// import { BrandLogo } from "./brand-logo";
import { PageContainer } from "./page-container";

type AppShellProps = {
  branding: {
    appName: string;
    logo?: ReactNode;
    logoText?: string;
  };
  sidebar?: ReactNode;
  mobileSidebarToggle?: ReactNode;
  breadcrumbs?: ReactNode;
  pageActions?: ReactNode;
  headerStart?: ReactNode;
  headerEnd?: ReactNode;
  children: ReactNode;
};

export function AppShell({
  sidebar,
  mobileSidebarToggle,
  breadcrumbs,
  pageActions,
  headerStart,
  headerEnd,
  children,
}: AppShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="flex min-h-screen">
        {sidebar}

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/75">
            <PageContainer className="flex h-16 items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-3">
                {mobileSidebarToggle}
                {headerStart}
                <div className="min-w-0">{breadcrumbs}</div>
              </div>

              <div className="flex items-center gap-2">
                {pageActions}
                {headerEnd}
              </div>
            </PageContainer>
          </header>

          <main className="bg-muted/10">
            <PageContainer className="py-6">{children}</PageContainer>
          </main>
        </div>
      </div>
    </div>
  );
}
