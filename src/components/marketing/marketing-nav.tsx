import Link from "next/link";
import type { NavItem } from "@/components/shells/shell-types";

type MarketingNavProps = {
  items: NavItem[];
};

export function MarketingNav({ items }: MarketingNavProps) {
  return (
    <nav className="hidden items-center gap-6 md:flex">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="text-sm text-muted-foreground transition hover:text-foreground"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
