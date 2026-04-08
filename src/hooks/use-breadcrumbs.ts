import { buildBreadcrumbs } from "@/routes/breadcrumbs";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

export function useBreadcrumbs(names?: Record<string, string>) {
  const pathname = usePathname();

  return useMemo(() => {
    if (!pathname) return [];
    return buildBreadcrumbs(pathname, names);
  }, [pathname, names]);
}
