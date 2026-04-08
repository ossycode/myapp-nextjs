import { CurrentUserDto } from "@/features/auth/api/auth.types";
import type { ResolvedAccess } from "./permission-types";

export function resolveAccessFromCurrentUser(
  user: CurrentUserDto | null | undefined,
): ResolvedAccess {
  return {
    permissions: user?.permissions ?? [],
    roles: user?.roles ?? [],
  };
}
