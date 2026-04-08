"use client";
import { authEvents } from "@/lib/events/auth-events";
import { createQueryClient } from "@/lib/react-query/query-client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

export default function AuthRedirector() {
  const router = useRouter();
  const pathname = usePathname();
  const search = useSearchParams()?.toString() ?? "";
  const qc = createQueryClient();

  useEffect(() => {
    return authEvents.onUnauthorized(() => {
      if (pathname?.startsWith("/login")) return;
      try {
        qc.clear();
      } catch {}
      const returnTo = pathname
        ? `${pathname}${search ? `?${search}` : ""}`
        : "/";
      router.replace(`/login?returnTo=${encodeURIComponent(returnTo)}`);
    });
  }, [qc, router, pathname, search]);

  return null;
}
