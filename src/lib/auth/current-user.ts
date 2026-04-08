import { apiEndpoints } from "@/lib/api/endpoints";
import { serverGet } from "../api/server-client";
import { ApiError } from "../api/api-error";

export type CurrentUser = {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  fullName?: string;
};

export async function getCurrentUser(): Promise<CurrentUser | null> {
  try {
    return await serverGet<CurrentUser>(apiEndpoints.auth.me);
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      return null;
    }
    throw error;
  }
}

export async function requireCurrentUser(): Promise<CurrentUser> {
  const user = await getCurrentUser();

  if (!user) {
    throw new Error("Authenticated user required.");
  }

  return user;
}
