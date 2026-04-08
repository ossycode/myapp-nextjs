import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { appConfig } from "@/config/app.config";
import { authConfig } from "@/config/auth.config";

/**
 * Returns true when the request has enough auth state
 * to be considered authenticated or refreshable.
 */
function hasSession(req: NextRequest): boolean {
  return Boolean(
    req.cookies.get(authConfig.cookies.accessToken)?.value ||
    req.cookies.get(authConfig.cookies.refreshToken)?.value,
  );
}

/**
 * Returns the tenant slug from cookie if present.
 * Used by subdomain/path tenancy modes.
 */
function getTenantSlug(req: NextRequest): string | null {
  const value = req.cookies.get(authConfig.cookies.tenantSlug)?.value;
  return value ? value.toLowerCase() : null;
}

/**
 * True when the path is one of the configured auth pages.
 */
function isAuthPage(pathname: string): boolean {
  return Object.values(authConfig.pages).includes(
    pathname as (typeof authConfig.pages)[keyof typeof authConfig.pages],
  );
}

/**
 * True when the path should bypass middleware checks.
 * Examples: framework internals, static assets, favicon, auth APIs.
 */
function isPublicPath(pathname: string): boolean {
  return appConfig.middleware.publicPrefixes.some((prefix) =>
    pathname.startsWith(prefix),
  );
}

/**
 * Protected areas of the application.
 * /app is always protected.
 * /portal is protected only when enabled.
 */
function getProtectedPrefixes(): string[] {
  const prefixes: string[] = [appConfig.urls.appBasePath];

  if (appConfig.features.enablePortal) {
    prefixes.push(appConfig.urls.portalBasePath);
  }

  return prefixes;
}

/**
 * True when the current path is inside a protected section.
 */
function isProtectedPath(pathname: string): boolean {
  return getProtectedPrefixes().some((prefix) => pathname.startsWith(prefix));
}

/**
 * Returns true if the current host is one of the root hosts
 * like example.com or www.example.com.
 */
function isRootHost(host: string): boolean {
  return appConfig.multiTenancy.rootHosts.includes(
    host as (typeof appConfig.multiTenancy.rootHosts)[number],
  );
}

/**
 * Returns true if host looks like a tenant subdomain
 * such as acme.example.com.
 */
function isTenantHost(host: string): boolean {
  const rootDomain = appConfig.multiTenancy.rootDomain;
  return host.endsWith(`.${rootDomain}`) && !isRootHost(host);
}

/**
 * Extracts the subdomain slug from a tenant host.
 * Example: acme.example.com -> acme
 */
function getSubdomainSlug(host: string): string | null {
  const rootDomain = appConfig.multiTenancy.rootDomain;

  if (!isTenantHost(host)) return null;

  return host.slice(0, host.length - `.${rootDomain}`.length).toLowerCase();
}

/**
 * Returns the pathname after the tenant path prefix.
 * Example:
 *   prefix=/t
 *   /t/acme/app/users -> { tenantSlug: "acme", remainingPath: "/app/users" }
 */
function parseTenantPath(pathname: string): {
  multiTenantSlug: string | null;
  remainingPath: string;
} {
  const prefix = appConfig.multiTenancy.multiTenantPathPrefix;

  if (!pathname.startsWith(`${prefix}/`)) {
    return { multiTenantSlug: null, remainingPath: pathname };
  }

  const rest = pathname.slice(prefix.length + 1); // remove "/t/"
  const [multiTenantSlug, ...remaining] = rest.split("/");

  return {
    multiTenantSlug: multiTenantSlug || null,
    remainingPath: remaining.length > 0 ? `/${remaining.join("/")}` : "/",
  };
}

/**
 * Redirects unauthenticated users from protected routes to login,
 * preserving returnTo.
 */
// function redirectToLogin(req: NextRequest): NextResponse {
//   const loginUrl = new URL(authConfig.pages.login, req.url);
//   loginUrl.searchParams.set(
//     "returnTo",
//     req.nextUrl.pathname + req.nextUrl.search,
//   );
//   return NextResponse.redirect(loginUrl);
// }

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;
  const host = req.headers.get("host") ?? "";
  const isAuthenticated = hasSession(req);
  const multiTenantSlug = getTenantSlug(req);
  const mode = appConfig.multiTenancy.mode;

  // 1) Skip framework/static/public paths
  if (isPublicPath(pathname)) {
    return NextResponse.next();
  }

  // 2) Redirect authenticated users away from auth pages
  if (isAuthenticated && isAuthPage(pathname)) {
    return NextResponse.redirect(new URL(appConfig.urls.appBasePath, req.url));
  }

  // 3) No tenancy mode
  if (mode === "none" || mode === "selected-org") {
    if (!isAuthenticated && isProtectedPath(pathname)) {
      // return redirectToLogin(req);
    }

    return NextResponse.next();
  }

  // 4) Subdomain tenancy mode
  if (mode === "subdomain") {
    const rootHost = isRootHost(host);
    const multiTenantHost = isTenantHost(host);
    const currentSubdomainSlug = getSubdomainSlug(host);

    // If authenticated and tenant slug exists, normalize root host -> tenant host
    if (isAuthenticated && multiTenantSlug && rootHost) {
      const dest = new URL(req.url);
      dest.host = `${multiTenantSlug}.${appConfig.multiTenancy.rootDomain}`;
      return NextResponse.redirect(dest);
    }

    // If already on tenant host but wrong tenant slug, normalize it
    if (
      isAuthenticated &&
      multiTenantSlug &&
      multiTenantHost &&
      currentSubdomainSlug &&
      currentSubdomainSlug !== multiTenantSlug
    ) {
      const dest = new URL(req.url);
      dest.host = `${multiTenantSlug}.${appConfig.multiTenancy.rootDomain}`;
      return NextResponse.redirect(dest);
    }

    // Protected areas still require auth
    if (!isAuthenticated && isProtectedPath(pathname)) {
      // return redirectToLogin(req);
    }

    return NextResponse.next();
  }

  // 5) Path tenancy mode
  if (mode === "path") {
    const { multiTenantSlug: pathMultiTenantSlug, remainingPath } =
      parseTenantPath(pathname);

    // If protected path is inside tenant path, auth is required
    if (
      pathMultiTenantSlug &&
      !isAuthenticated &&
      isProtectedPath(remainingPath)
    ) {
      // return redirectToLogin(req);
    }

    // If app is protected outside tenant path, still require auth
    if (!pathMultiTenantSlug && !isAuthenticated && isProtectedPath(pathname)) {
      // return redirectToLogin(req);
    }

    // Optional normalization: if cookie tenant exists and path tenant differs, redirect
    if (
      isAuthenticated &&
      multiTenantSlug &&
      pathMultiTenantSlug &&
      multiTenantSlug !== pathMultiTenantSlug
    ) {
      const dest = new URL(req.url);
      dest.pathname = `${appConfig.multiTenancy.multiTenantPathPrefix}/${multiTenantSlug}${remainingPath}`;
      dest.search = search;
      return NextResponse.redirect(dest);
    }

    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets).*)"],
};
