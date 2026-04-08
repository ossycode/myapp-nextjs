import { cn } from "@/lib/utils/cn";

type ProgressProps = {
  value: number;
  className?: string;
  indicatorClassName?: string;
  showLabel?: boolean;
};

export function Progress({
  value,
  className,
  indicatorClassName,
  showLabel = false,
}: ProgressProps) {
  const safeValue = Math.max(0, Math.min(100, value));

  return (
    <div className="space-y-2">
      <div
        className={cn(
          "h-2 w-full overflow-hidden rounded-full bg-muted",
          className,
        )}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safeValue}
      >
        <div
          className={cn("h-full bg-primary transition-all", indicatorClassName)}
          style={{ width: `${safeValue}%` }}
        />
      </div>

      {showLabel ? (
        <p className="text-xs text-muted-foreground">{safeValue}%</p>
      ) : null}
    </div>
  );
}
