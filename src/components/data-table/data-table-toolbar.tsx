"use client";

import type { ReactNode } from "react";
import { SearchableInput } from "@/components/ui/searchable-input";

type DataTableToolbarProps = {
  search?: string;
  onSearchChange?: (value: string) => void;
  filters?: ReactNode;
  actions?: ReactNode;
};

export function DataTableToolbar({
  search,
  onSearchChange,
  filters,
  actions,
}: DataTableToolbarProps) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      <div className="flex flex-1 flex-col gap-3 md:flex-row md:items-center">
        {onSearchChange ? (
          <div className="w-full max-w-md">
            <SearchableInput
              value={search ?? ""}
              onChange={(e) => onSearchChange(e.target.value)}
              onClear={() => onSearchChange("")}
              placeholder="Search..."
            />
          </div>
        ) : null}

        {filters}
      </div>

      {actions ? <div>{actions}</div> : null}
    </div>
  );
}
