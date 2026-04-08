"use client";

import type { ReactNode } from "react";
import type { TableSort } from "@/lib/api/table/table-types";
import { Button } from "@/components/ui/button";

type DataTableColumnHeaderProps = {
  id: string;
  label: ReactNode;
  sortable?: boolean;
  sort?: TableSort | null;
  onSortChange?: (sort: TableSort | null) => void;
};

export function DataTableColumnHeader({
  id,
  label,
  sortable,
  sort,
  onSortChange,
}: DataTableColumnHeaderProps) {
  if (!sortable) return <>{label}</>;

  const isActive = sort?.id === id;
  const direction = isActive ? sort?.direction : undefined;

  function handleClick() {
    if (!onSortChange) return;

    if (!isActive) {
      onSortChange({ id, direction: "asc" });
      return;
    }

    if (direction === "asc") {
      onSortChange({ id, direction: "desc" });
      return;
    }

    onSortChange(null);
  }

  return (
    <Button
      type="button"
      variant="ghost"
      size="sm"
      className="h-auto px-0 py-0 font-medium"
      onClick={handleClick}
    >
      <span className="inline-flex items-center gap-1">
        <span>{label}</span>
        <span className="text-xs text-muted-foreground">
          {!isActive ? "↕" : direction === "asc" ? "↑" : "↓"}
        </span>
      </span>
    </Button>
  );
}
