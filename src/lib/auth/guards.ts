import { redirect } from "next/navigation";
import { getSession } from "./session";
import { getCurrentUser } from "./current-user";
import { authConfig } from "@/config/auth.config";
import { RouteId } from "@/routes";

export async function requireAuth(options?: { next?: string }) {
  const session = await getSession();

  if (!session.isAuthenticated) {
    const loginPath = authConfig.pages.login;

    if (options?.next) {
      const params = new URLSearchParams({ next: options.next });
      redirect(`${loginPath}?${params.toString()}`);
    }

    redirect(loginPath);
  }

  return session;
}

export async function requireGuest(redirectTo = RouteId.APP) {
  const session = await getSession();

  if (session.isAuthenticated) {
    redirect(redirectTo);
  }
}

export async function requireUser(options?: { next?: string }) {
  await requireAuth(options);

  const user = await getCurrentUser();
  if (!user) {
    const loginPath = authConfig.pages.login;
    redirect(
      options?.next
        ? `${loginPath}?next=${encodeURIComponent(options.next)}`
        : loginPath,
    );
  }

  return user;
}
