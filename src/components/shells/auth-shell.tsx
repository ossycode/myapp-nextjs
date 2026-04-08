// src/components/shells/auth-shell.tsx
import type { ReactNode } from "react";
import type { ShellBranding } from "./shell-types";
import { BrandLogo } from "./brand-logo";

type AuthShellProps = {
  branding: ShellBranding;
  title?: string;
  subtitle?: string;
  footer?: ReactNode;
  children: ReactNode;
};

export function AuthShell({
  branding,
  title,
  subtitle,
  footer,
  children,
}: AuthShellProps) {
  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-4 py-10 sm:px-6">
        <div className="mb-8 flex justify-center">
          <BrandLogo
            href="/"
            text={branding.logoText ?? branding.appName}
            icon={branding.logo}
            className="text-xl font-semibold"
          />
        </div>

        <div className="rounded-2xl border bg-background p-6 shadow-sm sm:p-8">
          {title ? (
            <div className="mb-6 text-center">
              <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
              {subtitle ? (
                <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
              ) : null}
            </div>
          ) : null}

          {children}
        </div>

        {footer ? (
          <div className="mt-6 text-center text-sm text-muted-foreground">
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
