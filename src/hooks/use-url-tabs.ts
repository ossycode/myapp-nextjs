import { useEffect, useMemo, useState } from "react";
import { useRouteQuery } from "./use-route-query";

export type TabConfig<TId extends string> = {
  id: TId;
  label: string;
  description?: string;
  enabled?: boolean;
  reason?: string;
};

type UseUrlTabsOptions<TId extends string> = {
  /** query string key, e.g. "tab" */
  queryKey?: string;
  /** all tabs */
  tabs: TabConfig<TId>[];
  /** fallback tab if URL is missing/invalid */
  defaultId: TId;
};

/**
 * Keeps active tab in state, and (optionally) syncs it to the URL ?tab=...
 */
export function useUrlTabs<TId extends string>({
  queryKey = "tab",
  tabs,
  defaultId,
}: UseUrlTabsOptions<TId>) {
  const { get, setQuery } = useRouteQuery();

  // helper: only allow ids that exist in `tabs`
  const validIds = useMemo(() => new Set(tabs.map((t) => t.id)), [tabs]);

  const initialFromUrl = (() => {
    const raw = get(queryKey);
    if (!raw) return defaultId;
    return validIds.has(raw as TId) ? (raw as TId) : defaultId;
  })();

  const [activeId, setActiveId] = useState<TId>(initialFromUrl);

  useEffect(() => {
    const current = get(queryKey);
    if (!current || !validIds.has(current as TId)) {
      setQuery(
        { [queryKey]: initialFromUrl },
        { replace: true, scroll: false },
      );
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setTab = (id: TId) => {
    if (!validIds.has(id)) return;
    setActiveId(id);
    setQuery({ [queryKey]: id }, { replace: true, scroll: false });
  };

  const activeConfig = tabs.find((t) => t.id === activeId) ?? tabs[0];

  return { activeId, activeConfig, setTab };
}
