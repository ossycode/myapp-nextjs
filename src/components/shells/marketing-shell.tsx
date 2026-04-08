import type { ReactNode } from "react";
import Link from "next/link";
import type { NavItem, ShellBranding } from "./shell-types";
import { PageContainer } from "./page-container";
import { BrandLogo } from "./brand-logo";
import { ShellFooter } from "./shell-footer";

type MarketingShellProps = {
  branding: ShellBranding;
  nav?: ReactNode;
  navItems?: NavItem[];
  announcement?: ReactNode;
  headerEnd?: ReactNode;
  footer?: ReactNode;
  children: ReactNode;
};

export function MarketingShell({
  branding,
  nav,
  navItems,
  announcement,
  headerEnd,
  footer,
  children,
}: MarketingShellProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <header className="border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/75">
        {announcement ? (
          <div className="border-b">
            <PageContainer className="py-2">{announcement}</PageContainer>
          </div>
        ) : null}

        <PageContainer className="flex h-16 items-center justify-between gap-4">
          <BrandLogo
            href="/"
            text={branding.logoText ?? branding.appName}
            icon={branding.logo}
          />

          <div className="flex items-center gap-6">
            {nav}
            {!nav && navItems?.length ? (
              <nav className="hidden items-center gap-6 md:flex">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-sm text-muted-foreground transition hover:text-foreground"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            ) : null}
            {headerEnd}
          </div>
        </PageContainer>
      </header>

      <main className="flex-1">{children}</main>

      {footer ?? <ShellFooter />}
    </div>
  );
}
