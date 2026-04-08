import { cn } from "@/lib/utils/cn";
import { ReactNode } from "react";

type DashboardPageProps = {
  children: ReactNode;
  className?: string;
};

export function DashboardPage({ children, className }: DashboardPageProps) {
  return <div className={cn("space-y-6", className)}>{children}</div>;
}
