"use client";

import Link from "next/link";
import { useBreadcrumbs } from "@/hooks/use-breadcrumbs";

type AppBreadcrumbsProps = {
  names?: Record<string, string>;
};

export function AppBreadcrumbs({ names }: AppBreadcrumbsProps) {
  const items = useBreadcrumbs(names);

  if (!items.length) return null;

  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;

          return (
            <li key={item.href} className="flex items-center gap-2">
              {isLast ? (
                <span className="font-medium text-foreground">
                  {item.label}
                </span>
              ) : (
                <Link href={item.href} className="hover:text-foreground">
                  {item.label}
                </Link>
              )}
              {!isLast ? <span>/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
