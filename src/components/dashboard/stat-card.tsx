import { ReactNode } from "react";
import { Card, CardContent } from "../ui";
import { cn } from "@/lib/utils/cn";

type StatTrendTone = "neutral" | "positive" | "negative" | "warning";

type StatCardProps = {
  label: string;
  value: string;
  icon?: ReactNode;
  trend?: string;
  trendTone?: StatTrendTone;
  description?: string;
  className?: string;
};

const trendToneClasses: Record<StatTrendTone, string> = {
  neutral: "text-muted-foreground",
  positive: "text-emerald-600 dark:text-emerald-400",
  negative: "text-rose-600 dark:text-rose-400",
  warning: "text-amber-600 dark:text-amber-400",
};

export function StatCard({
  label,
  value,
  icon,
  trend,
  trendTone = "neutral",
  description,
  className,
}: StatCardProps) {
  return (
    <Card className={cn("rounded-2xl border bg-card shadow-sm", className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0 space-y-1">
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {value}
            </p>
          </div>

          {icon ? (
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border bg-background text-muted-foreground">
              {icon}
            </div>
          ) : null}
        </div>

        {(trend || description) && (
          <div className="mt-4 space-y-1">
            {trend ? (
              <p
                className={cn(
                  "text-sm font-medium",
                  trendToneClasses[trendTone],
                )}
              >
                {trend}
              </p>
            ) : null}

            {description ? (
              <p className="text-sm text-muted-foreground">{description}</p>
            ) : null}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
