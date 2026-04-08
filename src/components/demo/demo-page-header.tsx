import { cn } from "@/lib/utils/cn";
type DemoPageHeaderProps = {
  title: string;
  description?: string;
  className?: string;
};

export function DemoPageHeader({
  title,
  description,
  className,
}: DemoPageHeaderProps) {
  return (
    <div className={cn("space-y-2", className)}>
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      {description ? (
        <p className="text-sm text-muted-foreground">{description}</p>
      ) : null}
    </div>
  );
}
