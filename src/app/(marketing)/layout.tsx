import type { Metadata } from "next";
import { MarketingShell } from "@/components/shells/marketing-shell";

import Link from "next/link";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { appConfig } from "@/config/app.config";
import { marketingNav } from "@/config/navigation";
import { MarketingNav } from "@/components/marketing/marketing-nav";
import { authConfig } from "@/config/auth.config";

export const metadata: Metadata = buildMetadata();

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <MarketingShell
      branding={{
        appName: appConfig.branding.appName,
        logoText: appConfig.branding.logoText,
      }}
      nav={<MarketingNav items={marketingNav} />}
      headerEnd={
        <div className="flex items-center gap-2">
          <Link
            href={authConfig.pages.login}
            className="text-sm text-muted-foreground transition hover:text-foreground"
          >
            Sign in
          </Link>
          <Link
            href={authConfig.pages.register}
            className="rounded-md border px-3 py-2 text-sm font-medium"
          >
            Get started
          </Link>
        </div>
      }
    >
      {children}
    </MarketingShell>
  );
}
