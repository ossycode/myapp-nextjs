import { Primitive } from "@/routes/generated";
import { withQuery } from "@/routes/route-helpers";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useMemo } from "react";

type QueryValue = Primitive | undefined;
type QueryUpdates = Record<string, QueryValue>;

export function useRouteQuery() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // All current query params as a plain object
  const query = useMemo(() => {
    const obj: Record<string, string> = {};
    searchParams.forEach((value, key) => {
      obj[key.toLowerCase()] = value;
    });
    return obj;
  }, [searchParams]);

  // Convenience getter
  const get = useCallback(
    (key: string): string | undefined => {
      const value = searchParams.get(key.toLowerCase());
      return value ?? undefined;
    },
    [searchParams],
  );

  const setQuery = useCallback(
    (
      updates: QueryUpdates,
      options?: { replace?: boolean; scroll?: boolean },
    ) => {
      // 1. Current URL params (already normalized to lowercase)
      const current: QueryUpdates = {};
      searchParams.forEach((value, key) => {
        current[key.toLowerCase()] = value;
      });

      // 2. Normalize incoming updates keys *also* to lowercase
      const normalizedUpdates: QueryUpdates = {};
      for (const [k, v] of Object.entries(updates)) {
        normalizedUpdates[k.toLowerCase()] = v;
      }

      // 3. Merge and drop undefined / null / ""
      const merged: QueryUpdates = {};
      for (const [k, v] of Object.entries({
        ...current,
        ...normalizedUpdates,
      })) {
        if (v === undefined || v === null || v === "") continue;
        merged[k] = String(v);
      }

      const url = withQuery(pathname, merged);
      const replace = options?.replace ?? true;
      const scroll = options?.scroll ?? false;

      if (replace) {
        router.replace(url, { scroll });
      } else {
        router.push(url, { scroll });
      }
    },
    [router, pathname, searchParams],
  );

  return { query, get, setQuery, pathname };
}
