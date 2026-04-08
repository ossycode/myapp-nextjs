import { authConfig } from "@/config/auth.config";
import { RouteId } from "@/routes";
import { redirect } from "next/navigation";

export function buildLoginRedirectUrl(returnTo?: string) {
  const loginPath = authConfig.pages.login;

  if (!returnTo) {
    return loginPath;
  }

  const params = new URLSearchParams({ returnTo });
  return `${loginPath}?${params.toString()}`;
}

export function redirectToLogin(returnTo?: string) {
  redirect(buildLoginRedirectUrl(returnTo));
}

export function redirectAfterLogin(
  defaultPath = RouteId.APP,
  returnTo?: string | null,
) {
  redirect(returnTo || defaultPath);
}

export function redirectAuthenticatedUser(defaultPath = RouteId.APP) {
  redirect(defaultPath);
}
