import type { Metadata } from "next";
import { PortalShell } from "@/components/shells/portal-shell";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { appConfig } from "@/config/app.config";
import { portalNav } from "@/config/navigation";
import { PortalNav } from "@/components/portal/portal-nav";

export const metadata: Metadata = buildMetadata({
  title: "Portal",
  noIndex: true,
});

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PortalShell
      branding={{
        appName: appConfig.branding.appName,
        logoText: appConfig.branding.logoText,
      }}
      nav={<PortalNav items={portalNav} />}
    >
      {children}
    </PortalShell>
  );
}
