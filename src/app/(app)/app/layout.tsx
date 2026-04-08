import { BackendGate } from "@/components/system/backend-gate";
import { appConfig } from "@/config/app.config";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { Metadata } from "next";
import React from "react";
import { requireUser } from "@/lib/auth/guards";
import { RouteId } from "@/routes";
import { resolveMultiTenantContext } from "@/lib/multiTenancy/multi-tenant-resolver";
import { MultiTenantProvider } from "@/lib/multiTenancy/multi-tenant-context";
import { appNavSections } from "@/config/app-nav";
import { AppChrome } from "@/components/navigation/app-navigation-frame";

export const metadata: Metadata = buildMetadata({
  title: "App",
  noIndex: true,
});

export default async function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // await requireUser({ next: RouteId.APP });
  const multiTenant = await resolveMultiTenantContext(RouteId.APP);

  return (
    <MultiTenantProvider
      mode={multiTenant.mode}
      activeMultiTenantSlug={multiTenant.multiTenantSlug}
    >
      <BackendGate enabled={appConfig.features.enableBackendGate}>
        <AppChrome
          branding={{
            appName: appConfig.branding.appName,
            logoText: appConfig.branding.logoText,
          }}
          sections={appNavSections}
        >
          {children}
        </AppChrome>
      </BackendGate>
    </MultiTenantProvider>
  );
}
