import type { ReactNode } from "react";

export type SortDirection = "asc" | "desc";

export type TableSort = {
  id: string;
  direction: SortDirection;
};

export type TablePagination = {
  page: number;
  pageSize: number;
};

export type TableFilters = Record<string, unknown>;

export type TableState<
  TFilters extends TableFilters = Record<string, unknown>,
> = {
  pagination: TablePagination;
  sort?: TableSort | null;
  filters: TFilters;
  search?: string;
};

export type PagedResult<T> = {
  items: T[];
  page: number;
  pageSize: number;
  totalCount: number;
  totalPages?: number;
};

export type TableColumn<T> = {
  id: string;
  header: ReactNode;
  cell: (row: T, index: number) => ReactNode;
  sortable?: boolean;
  className?: string;
  headerClassName?: string;
};

export type DataTableProps<T> = {
  columns: TableColumn<T>[];
  rows: T[];
  getRowId: (row: T, index: number) => string;

  loading?: boolean;
  error?: string | null;
  onRetry?: () => void;

  emptyTitle?: string;
  emptyDescription?: string;
  emptyAction?: ReactNode;

  page: number;
  pageSize: number;
  totalCount: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;

  sort?: TableSort | null;
  onSortChange?: (sort: TableSort | null) => void;

  toolbar?: ReactNode;
  className?: string;
};
