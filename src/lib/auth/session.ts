import { authConfig } from "@/config/auth.config";
import { cookies } from "next/headers";

export type AppSession = {
  isAuthenticated: boolean;
  accessToken?: string;
  refreshToken?: string;
};

export async function getSession(): Promise<AppSession> {
  const cookieStore = await cookies();

  const accessToken =
    cookieStore.get(authConfig.cookies.accessToken)?.value || undefined;
  const refreshToken =
    cookieStore.get(authConfig.cookies.refreshToken)?.value || undefined;

  return {
    isAuthenticated: !!(accessToken || refreshToken),
    accessToken,
    refreshToken,
  };
}

export async function isAuthenticated(): Promise<boolean> {
  const session = await getSession();
  return session.isAuthenticated;
}
