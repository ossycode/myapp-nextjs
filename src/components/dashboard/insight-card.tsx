import { ReactNode } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../ui";
import { cn } from "@/lib/utils/cn";

type InsightCardProps = {
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
};

export function InsightCard({
  title,
  description,
  children,
  className,
}: InsightCardProps) {
  return (
    <Card className={cn("rounded-2xl border bg-card shadow-sm", className)}>
      <CardHeader className="space-y-1 pb-3">
        <CardTitle className="text-base">{title}</CardTitle>
        {description ? <CardDescription>{description}</CardDescription> : null}
      </CardHeader>

      <CardContent>{children}</CardContent>
    </Card>
  );
}
