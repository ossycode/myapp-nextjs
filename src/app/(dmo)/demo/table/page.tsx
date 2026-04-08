"use client";

import * as React from "react";
import { DataTable } from "@/components/data-table/data-table";
import { DataTableToolbar } from "@/components/data-table/data-table-toolbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useTableUrlState } from "@/lib/api/table/table-url-state";
import { buildTableParams } from "@/lib/api/table/params";
import type {
  PagedResult,
  TableColumn,
  TableSort,
} from "@/lib/api/table/table-types";
import { DemoPageHeader } from "@/components/demo/demo-page-header";
import { DemoSection } from "@/components/demo/demo-section";

type DemoProject = {
  id: string;
  name: string;
  owner: string;
  status: "Draft" | "Active" | "Archived";
};

const ALL_PROJECTS: DemoProject[] = [
  { id: "1", name: "Alpha CRM", owner: "Ossy", status: "Active" },
  { id: "2", name: "Booking SaaS", owner: "Mia", status: "Draft" },
  { id: "3", name: "Card Trade", owner: "James", status: "Active" },
  { id: "4", name: "Portfolio Site", owner: "Sarah", status: "Archived" },
  { id: "5", name: "CAS Prep Master", owner: "Ossy", status: "Draft" },
  { id: "6", name: "Aviation Platform", owner: "John", status: "Active" },
  { id: "7", name: "Property Manager", owner: "Mia", status: "Active" },
  { id: "8", name: "DMO Playground", owner: "James", status: "Draft" },
  { id: "9", name: "Template Core", owner: "Ossy", status: "Active" },
  { id: "10", name: "Tenant Portal", owner: "Sarah", status: "Archived" },
  { id: "11", name: "Admin Dashboard", owner: "John", status: "Active" },
  { id: "12", name: "Docs Revamp", owner: "Mia", status: "Draft" },
];

function applySearch(rows: DemoProject[], search?: string) {
  if (!search?.trim()) return rows;

  const q = search.toLowerCase();
  return rows.filter(
    (row) =>
      row.name.toLowerCase().includes(q) ||
      row.owner.toLowerCase().includes(q) ||
      row.status.toLowerCase().includes(q),
  );
}

function applySort(rows: DemoProject[], sort?: TableSort | null) {
  if (!sort) return rows;

  const sorted = [...rows].sort((a, b) => {
    const aValue = String(a[sort.id as keyof DemoProject] ?? "");
    const bValue = String(b[sort.id as keyof DemoProject] ?? "");
    return aValue.localeCompare(bValue);
  });

  return sort.direction === "desc" ? sorted.reverse() : sorted;
}

function applyPagination(
  rows: DemoProject[],
  page: number,
  pageSize: number,
): PagedResult<DemoProject> {
  const totalCount = rows.length;
  const start = (page - 1) * pageSize;
  const items = rows.slice(start, start + pageSize);

  return {
    items,
    page,
    pageSize,
    totalCount,
    totalPages: Math.max(1, Math.ceil(totalCount / pageSize)),
  };
}

function ProjectStatusBadge({ status }: { status: DemoProject["status"] }) {
  if (status === "Active") return <Badge variant="success">{status}</Badge>;
  if (status === "Draft") return <Badge variant="warning">{status}</Badge>;
  return <Badge variant="outline">{status}</Badge>;
}

export default function DmoTablePage() {
  const { state, setPage, setPageSize, setSearch, setSort, clearSort } =
    useTableUrlState({
      defaultPage: 1,
      defaultPageSize: 5,
      defaultFilters: {},
      defaultSearch: "",
    });

  const [loading, setLoading] = React.useState(false);
  const [errorMode, setErrorMode] = React.useState(false);

  const columns = React.useMemo<TableColumn<DemoProject>[]>(
    () => [
      {
        id: "name",
        header: "Name",
        sortable: true,
        cell: (row) => row.name,
      },
      {
        id: "owner",
        header: "Owner",
        sortable: true,
        cell: (row) => row.owner,
      },
      {
        id: "status",
        header: "Status",
        sortable: true,
        cell: (row) => <ProjectStatusBadge status={row.status} />,
      },
    ],
    [],
  );

  const processed = React.useMemo(() => {
    const searched = applySearch(ALL_PROJECTS, state.search);
    const sorted = applySort(searched, state.sort);
    return applyPagination(
      sorted,
      state.pagination.page,
      state.pagination.pageSize,
    );
  }, [state]);

  React.useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 350);
    return () => clearTimeout(timer);
  }, [state]);

  const paramsPreview = buildTableParams(
    {
      page: state.pagination.page,
      pageSize: state.pagination.pageSize,
    },
    state.sort ? { sort: state.sort.id, dir: state.sort.direction } : undefined,
    state.search ? { search: state.search } : undefined,
  );

  return (
    <div className="space-y-10">
      <DemoPageHeader
        title="Data Table"
        description="Pagination, sorting, search, empty/loading/error states, and URL-backed table state."
      />

      <DemoSection title="Interactive data table">
        <div className="space-y-4">
          <DataTable
            columns={columns}
            rows={errorMode ? [] : processed.items}
            getRowId={(row) => row.id}
            loading={loading}
            error={errorMode ? "Simulated request failure." : null}
            onRetry={() => setErrorMode(false)}
            page={processed.page}
            pageSize={processed.pageSize}
            totalCount={processed.totalCount}
            onPageChange={setPage}
            onPageSizeChange={setPageSize}
            sort={state.sort}
            onSortChange={(nextSort) => {
              if (!nextSort) {
                clearSort();
                return;
              }
              setSort(nextSort.id, nextSort.direction);
            }}
            toolbar={
              <DataTableToolbar
                search={state.search}
                onSearchChange={setSearch}
                actions={
                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => setErrorMode((prev) => !prev)}
                    >
                      {errorMode ? "Disable error" : "Simulate error"}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {
                        setSearch("zzzz-no-match");
                        setPage(1);
                      }}
                    >
                      Simulate empty
                    </Button>
                    <Button type="button">New project</Button>
                  </div>
                }
              />
            }
          />
        </div>
      </DemoSection>

      <DemoSection title="Current query state">
        <pre className="overflow-x-auto rounded-md border bg-muted/40 p-4 text-xs text-muted-foreground">
          {JSON.stringify(
            {
              state,
              paramsPreview,
            },
            null,
            2,
          )}
        </pre>
      </DemoSection>
    </div>
  );
}
