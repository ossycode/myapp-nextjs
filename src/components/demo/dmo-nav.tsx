import { cn } from "@/lib/utils/cn";
import Link from "next/link";

const items = [
  { href: "/demo", label: "Overview" },
  { href: "/demo/button", label: "Button" },
  { href: "/demo/input", label: "Input" },
  { href: "/demo/feedback", label: "Feedback" },
  { href: "/demo/overlays", label: "Overlays" },
  { href: "/demo/selection", label: "Selection" },
  { href: "/demo/navigation", label: "Navigation" },
  { href: "/demo/upload", label: "Upload" },
  { href: "/demo/table", label: "Table" },
  { href: "/demo/forms", label: "Forms" },
];

export function DmoNav() {
  return (
    <nav className="flex flex-wrap gap-2">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className={cn(
            "rounded-md border bg-background px-3 py-2 text-sm text-muted-foreground transition hover:bg-accent hover:text-accent-foreground",
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
