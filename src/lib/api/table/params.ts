import type { SortDirection } from "./table-types";

export type PaginationParams = {
  page?: number;
  pageSize?: number;
};

export type SortParams = {
  sort?: string;
  dir?: SortDirection;
};

export type FilterParams = Record<
  string,
  string | number | boolean | null | undefined
>;

export function cleanParams<T extends Record<string, unknown>>(
  params: T,
): Partial<T> {
  const result: Partial<T> = {};

  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === "") continue;
    result[key as keyof T] = value as T[keyof T];
  }

  return result;
}

export function buildTableParams(
  pagination?: PaginationParams,
  sort?: SortParams,
  filters?: FilterParams,
) {
  return cleanParams({
    ...pagination,
    ...sort,
    ...filters,
  });
}
