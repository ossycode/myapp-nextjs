import { cookies, headers } from "next/headers";

import type { MultiTenantResolutionResult } from "./multi-tenant-types";
import { appConfig } from "@/config/app.config";
import { authConfig } from "@/config/auth.config";

function isRootHost(host: string): boolean {
  return appConfig.multiTenancy.rootHosts.includes(
    host as (typeof appConfig.multiTenancy.rootHosts)[number],
  );
}

function isMultiTenantHost(host: string): boolean {
  const rootDomain = appConfig.multiTenancy.rootDomain;
  return host.endsWith(`.${rootDomain}`) && !isRootHost(host);
}

function getSubdomainSlug(host: string): string | undefined {
  if (!isMultiTenantHost(host)) return undefined;

  const rootDomain = appConfig.multiTenancy.rootDomain;
  return host.slice(0, host.length - `.${rootDomain}`.length).toLowerCase();
}

function parsePathMultiTenantSlug(pathname: string): string | undefined {
  const prefix = appConfig.multiTenancy.multiTenantPathPrefix;

  if (!pathname.startsWith(`${prefix}/`)) return undefined;

  const rest = pathname.slice(prefix.length + 1);
  const [multiTenantSlug] = rest.split("/");

  return multiTenantSlug || undefined;
}

export async function resolveMultiTenantContext(
  pathname?: string,
): Promise<MultiTenantResolutionResult> {
  const mode = appConfig.multiTenancy.mode;
  const cookieStore = await cookies();
  const headerStore = await headers();

  if (mode === "none") {
    return { mode };
  }

  if (mode === "selected-org") {
    const multiTenantSlug =
      cookieStore.get(authConfig.cookies.tenantSlug)?.value || undefined;

    return {
      mode,
      multiTenantSlug,
    };
  }

  const host = headerStore.get("host") ?? "";

  if (mode === "subdomain") {
    return {
      mode,
      multiTenantSlug: getSubdomainSlug(host),
    };
  }

  if (mode === "path") {
    return {
      mode,
      multiTenantSlug: pathname
        ? parsePathMultiTenantSlug(pathname)
        : undefined,
    };
  }

  return { mode };
}
