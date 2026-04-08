/* AUTO-GENERATED FILE. DO NOT EDIT BY HAND. */
// Run `pnpm routes:generate` to regenerate.

export type Primitive = string | number | boolean | null | undefined;

export enum RouteId {
  ROOT = "/",
  APP = "/app",
  APP_ROLES = "/app/roles",
  APP_USERS = "/app/users",
  CONTACT = "/contact",
  FORGOT_PASSWORD = "/forgot-password",
  LOGIN = "/login",
  PAGE_TSX = "/page.tsx",
  PORTAL = "/portal",
  PRICING = "/pricing",
  REGISTER = "/register",
}

export type RouteParamsMap = {
  "/": undefined;
  "/app": undefined;
  "/app/roles": undefined;
  "/app/users": undefined;
  "/contact": undefined;
  "/forgot-password": undefined;
  "/login": undefined;
  "/page.tsx": undefined;
  "/portal": undefined;
  "/pricing": undefined;
  "/register": undefined;
};

export type RouteIdToParams = {
  [K in RouteId]: RouteParamsMap[K];
};

export const routes = {
  "/": () => "/",
  "/app": () => "/app",
  "/app/roles": () => "/app/roles",
  "/app/users": () => "/app/users",
  "/contact": () => "/contact",
  "/forgot-password": () => "/forgot-password",
  "/login": () => "/login",
  "/page.tsx": () => "/page.tsx",
  "/portal": () => "/portal",
  "/pricing": () => "/pricing",
  "/register": () => "/register",
} as const;

export type RoutePattern = keyof typeof routes;

export function buildRoute<K extends RouteId>(
  routeId: K,
  ...args: RouteIdToParams[K] extends undefined
    ? []
    : [params: RouteIdToParams[K]]
): string {
  const fn = routes[routeId as RoutePattern] as (
    ...fnArgs: unknown[]
  ) => string;
  return fn(...args);
}

export function buildRouteFromPattern<K extends RoutePattern>(
  pattern: K,
  ...args: RouteParamsMap[K] extends undefined
    ? []
    : [params: RouteParamsMap[K]]
): string {
  const fn = routes[pattern] as (...fnArgs: unknown[]) => string;
  return fn(...args);
}
