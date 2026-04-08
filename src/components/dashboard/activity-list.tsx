import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

export type ActivityItem = {
  id: string;
  title: string;
  description?: string;
  time?: string;
  icon?: ReactNode;
};

type ActivityListProps = {
  items: ActivityItem[];
  className?: string;
};

export function ActivityList({ items, className }: ActivityListProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {items.map((item, index) => (
        <div
          key={item.id}
          className={cn(
            "flex gap-3",
            index !== items.length - 1 && "border-b pb-4",
          )}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border bg-background text-muted-foreground">
            {item.icon}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-3">
              <p className="text-sm font-medium text-foreground">
                {item.title}
              </p>
              {item.time ? (
                <span className="shrink-0 text-xs text-muted-foreground">
                  {item.time}
                </span>
              ) : null}
            </div>

            {item.description ? (
              <p className="mt-1 text-sm text-muted-foreground">
                {item.description}
              </p>
            ) : null}
          </div>
        </div>
      ))}
    </div>
  );
}
