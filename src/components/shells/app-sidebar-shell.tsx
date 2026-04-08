"use client";

import { useSidebar } from "@/contexts/sidebar-context";
import { cn } from "@/lib/utils/cn";
import { BrandLogo } from "./brand-logo";
import { SidebarToggle } from "../navigation/sidebar-toggle";

type AppSidebarShellProps = {
  logoText: string;
  children: React.ReactNode;
};

export function AppSidebarShell({ logoText, children }: AppSidebarShellProps) {
  const { collapsed } = useSidebar();

  return (
    <aside
      className={cn(
        "hidden border-r bg-muted/20 transition-[width] duration-200 lg:block",
        collapsed ? "w-21" : "w-70",
      )}
    >
      <div className="sticky top-0 flex h-screen flex-col">
        <div className="flex h-16 items-center justify-between border-b px-4">
          <div className={cn("min-w-0", collapsed && "flex-1")}>
            <BrandLogo
              href="/app"
              text={collapsed ? "M" : logoText}
              className={cn(
                "inline-flex items-center gap-2 font-semibold tracking-tight",
                collapsed && "justify-center",
              )}
            />
          </div>

          {!collapsed ? <SidebarToggle /> : null}
        </div>

        {collapsed ? (
          <div className="border-b px-3 py-3">
            <SidebarToggle />
          </div>
        ) : null}

        <div className="flex-1 overflow-y-auto p-3">{children}</div>
      </div>
    </aside>
  );
}
