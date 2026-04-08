"use client";

import Link from "next/link";
import type { NavItem } from "@/components/shells/shell-types";
import { AppNavSection } from "@/config/navigation";
import { cn } from "@/lib/utils/cn";
import { usePathname } from "next/navigation";
import { useSidebar } from "@/contexts/sidebar-context";
import { RouteId } from "@/routes";

type AppSidebarProps = {
  sections: AppNavSection[];
  forceExpanded?: boolean;
};

function isItemActive(pathname: string, href: string) {
  if (href === RouteId.APP) return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppSidebar({
  sections,
  forceExpanded = false,
}: AppSidebarProps) {
  const pathname = usePathname();
  const { collapsed } = useSidebar();

  const isCollapsed = forceExpanded ? false : collapsed;

  return (
    <nav className="space-y-6">
      {sections.map((section) => (
        <div key={section.title} className="space-y-2">
          {!isCollapsed ? (
            <p className="px-3 text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground/80">
              {section.title}
            </p>
          ) : null}

          <div className="space-y-1">
            {section.items.map((item) => {
              const active = isItemActive(pathname, item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-disabled={item.disabled}
                  className={cn(
                    "group flex items-center rounded-xl text-sm transition-colors",
                    isCollapsed
                      ? "justify-center px-2 py-2.5"
                      : "justify-between px-3 py-2.5",
                    item.disabled
                      ? "pointer-events-none opacity-50"
                      : active
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:bg-background hover:text-foreground",
                  )}
                  title={isCollapsed ? item.label : undefined}
                >
                  <span
                    className={cn(
                      "flex min-w-0 items-center",
                      isCollapsed ? "justify-center" : "gap-3",
                    )}
                  >
                    {item.icon ? (
                      <span
                        className={cn(
                          "shrink-0",
                          active
                            ? "text-primary-foreground"
                            : "text-muted-foreground group-hover:text-foreground",
                        )}
                      >
                        {item.icon}
                      </span>
                    ) : null}

                    {!isCollapsed ? (
                      <span className="truncate">{item.label}</span>
                    ) : null}
                  </span>

                  {!isCollapsed && item.badge ? (
                    <span
                      className={cn(
                        "rounded-full border px-2 py-0.5 text-[11px]",
                        active
                          ? "border-primary-foreground/20 bg-primary-foreground/10 text-primary-foreground"
                          : "border-border bg-background text-muted-foreground",
                      )}
                    >
                      {item.badge}
                    </span>
                  ) : null}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}
