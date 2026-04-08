import Link from "next/link";
import { ArrowRight } from "lucide-react";

type DemoCardProps = {
  href: string;
  title: string;
  description: string;
};

export function DemoCard({ href, title, description }: DemoCardProps) {
  return (
    <Link
      href={href}
      className="group rounded-lg border bg-card p-6 transition hover:border-foreground/20 hover:shadow-sm"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-base font-semibold">{title}</h3>
          <p className="mt-2 text-sm text-muted-foreground">{description}</p>
        </div>
        <ArrowRight className="h-4 w-4 shrink-0 text-muted-foreground transition group-hover:translate-x-0.5 group-hover:text-foreground" />
      </div>
    </Link>
  );
}
