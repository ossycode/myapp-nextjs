import { cn } from "@/lib/utils/cn";

type ErrorStateProps = {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
};

export function ErrorState({
  title = "Something went wrong",
  description = "Please try again or come back later.",
  action,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-destructive/25 bg-destructive/10 p-6",
        className,
      )}
      role="alert"
    >
      <h3 className="text-sm font-semibold text-destructive">{title}</h3>
      <p className="mt-1 text-sm text-destructive/90">{description}</p>
      {action ? <div className="mt-4">{action}</div> : null}
    </div>
  );
}
