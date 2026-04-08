import type { ReactNode } from "react";
import type { NavItem, ShellBranding } from "./shell-types";

import Link from "next/link";
import { PageContainer } from "./page-container";
import { BrandLogo } from "./brand-logo";

type PortalShellProps = {
  branding: ShellBranding;
  nav?: ReactNode;
  navItems?: NavItem[];
  headerEnd?: ReactNode;
  children: ReactNode;
};

export function PortalShell({
  branding,
  nav,
  navItems,
  headerEnd,
  children,
}: PortalShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-20 border-b bg-background">
        <PageContainer className="flex h-14 items-center justify-between gap-4">
          <BrandLogo
            href="/portal"
            text={branding.logoText ?? branding.appName}
            icon={branding.logo}
            className="inline-flex items-center gap-2 text-sm font-semibold"
          />

          {headerEnd}
        </PageContainer>

        {nav ? (
          <div className="overflow-x-auto border-t">{nav}</div>
        ) : navItems?.length ? (
          <div className="overflow-x-auto border-t">
            <nav className="flex min-w-max gap-2 px-4 py-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full border px-3 py-1.5 text-sm"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      <main>
        <PageContainer className="max-w-3xl py-4 sm:py-6">
          {children}
        </PageContainer>
      </main>
    </div>
  );
}
