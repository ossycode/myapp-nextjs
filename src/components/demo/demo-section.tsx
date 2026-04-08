import type { ReactNode } from "react";
import { cn } from "@/lib/utils/cn";
type DemoSectionProps = {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function DemoSection({
  title,
  description,
  children,
  className,
}: DemoSectionProps) {
  return (
    <section className={cn("space-y-4", className)}>
      <div>
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        {description ? (
          <p className="mt-1 text-sm text-muted-foreground">{description}</p>
        ) : null}
      </div>
      <div className="rounded-lg border bg-card p-6">{children}</div>
    </section>
  );
}
