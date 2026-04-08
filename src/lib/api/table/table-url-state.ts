"use client";

import { useMemo } from "react";
import { useRouteQuery } from "@/hooks/use-route-query";
import type { SortDirection, TableFilters, TableState } from "./table-types";

type UseTableUrlStateOptions<TFilters extends TableFilters> = {
  defaultPage?: number;
  defaultPageSize?: number;
  defaultFilters: TFilters;
  defaultSearch?: string;
};

export function useTableUrlState<TFilters extends TableFilters>(
  options: UseTableUrlStateOptions<TFilters>,
) {
  const { get, setQuery } = useRouteQuery();

  const state = useMemo<TableState<TFilters>>(() => {
    const rawPage = Number(get("page") ?? options.defaultPage ?? 1);
    const rawPageSize = Number(
      get("pagesize") ?? options.defaultPageSize ?? 10,
    );

    const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
    const pageSize =
      Number.isFinite(rawPageSize) && rawPageSize > 0 ? rawPageSize : 10;

    const sortId = get("sort");
    const sortDir = get("dir") as SortDirection | undefined;
    const search = get("search") ?? options.defaultSearch ?? "";

    const filters = { ...options.defaultFilters };

    for (const key of Object.keys(filters)) {
      const raw = get(key);
      if (raw !== undefined) {
        (filters as Record<string, unknown>)[key] = raw;
      }
    }

    return {
      pagination: { page, pageSize },
      sort:
        sortId && (sortDir === "asc" || sortDir === "desc")
          ? { id: sortId, direction: sortDir }
          : null,
      filters,
      search,
    };
  }, [
    get,
    options.defaultFilters,
    options.defaultPage,
    options.defaultPageSize,
    options.defaultSearch,
  ]);

  function setPage(page: number) {
    setQuery({ page });
  }

  function setPageSize(pageSize: number) {
    setQuery({ page: 1, pageSize });
  }

  function setSearch(search: string) {
    setQuery({ page: 1, search });
  }

  function setSort(id: string, direction: SortDirection) {
    setQuery({ page: 1, sort: id, dir: direction });
  }

  function clearSort() {
    setQuery({ sort: undefined, dir: undefined, page: 1 });
  }

  function setFilter<K extends keyof TFilters>(key: K, value: TFilters[K]) {
    setQuery({
      page: 1,
      [String(key)]: value as string | number | boolean | null | undefined,
    });
  }

  function resetFilters() {
    const cleared: Record<string, undefined> = {};

    for (const key of Object.keys(options.defaultFilters)) {
      cleared[key] = undefined;
    }

    setQuery({
      page: 1,
      search: undefined,
      sort: undefined,
      dir: undefined,
      ...cleared,
    });
  }

  return {
    state,
    setPage,
    setPageSize,
    setSearch,
    setSort,
    clearSort,
    setFilter,
    resetFilters,
  };
}
