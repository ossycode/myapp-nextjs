import { cn } from "@/lib/utils/cn";

type FormDescriptionProps = {
  children: React.ReactNode;
  className?: string;
};

export function FormDescription({ children, className }: FormDescriptionProps) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>{children}</p>
  );
}
