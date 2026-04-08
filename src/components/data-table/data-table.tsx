"use client";

import type { DataTableProps } from "@/lib/api/table/table-types";
import { DataTableColumnHeader } from "./data-table-column-header";
import { DataTablePagination } from "./data-table-pagination";
import { cn } from "@/lib/utils/cn";
import { Button, EmptyState, ErrorState, Skeleton } from "../ui";

export function DataTable<T>({
  columns,
  rows,
  getRowId,
  loading,
  error,
  onRetry,
  emptyTitle = "No results found",
  emptyDescription = "Try adjusting your filters or search.",
  emptyAction,
  page,
  pageSize,
  totalCount,
  onPageChange,
  onPageSizeChange,
  sort,
  onSortChange,
  toolbar,
  className,
}: DataTableProps<T>) {
  const showEmpty = !loading && !error && rows.length === 0;

  return (
    <div className={cn("space-y-4", className)}>
      {toolbar}

      <div className="overflow-x-auto rounded-2xl border bg-card">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b bg-muted/40">
              {columns.map((column) => (
                <th
                  key={column.id}
                  className={cn(
                    "px-4 py-3 text-left align-middle font-medium text-foreground",
                    column.headerClassName,
                  )}
                >
                  <DataTableColumnHeader
                    id={column.id}
                    label={column.header}
                    sortable={column.sortable}
                    sort={sort}
                    onSortChange={onSortChange}
                  />
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {loading
              ? Array.from({ length: Math.min(pageSize, 5) }).map(
                  (_, rowIndex) => (
                    <tr key={rowIndex} className="border-b last:border-0">
                      {columns.map((column) => (
                        <td key={column.id} className="px-4 py-3">
                          <Skeleton className="h-4 w-full max-w-45" />
                        </td>
                      ))}
                    </tr>
                  ),
                )
              : rows.map((row, index) => (
                  <tr
                    key={getRowId(row, index)}
                    className="border-b last:border-0 hover:bg-muted/20"
                  >
                    {columns.map((column) => (
                      <td
                        key={column.id}
                        className={cn(
                          "px-4 py-3 align-middle",
                          column.className,
                        )}
                      >
                        {column.cell(row, index)}
                      </td>
                    ))}
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      {error ? (
        <ErrorState
          title="Could not load table"
          description={error}
          action={
            onRetry ? (
              <Button type="button" variant="outline" onClick={onRetry}>
                Retry
              </Button>
            ) : null
          }
        />
      ) : null}

      {showEmpty ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          action={emptyAction}
        />
      ) : null}

      {!loading && !error && totalCount > 0 ? (
        <DataTablePagination
          page={page}
          pageSize={pageSize}
          totalCount={totalCount}
          onPageChange={onPageChange}
          onPageSizeChange={onPageSizeChange}
        />
      ) : null}
    </div>
  );
}
