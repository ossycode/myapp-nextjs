import Link from "next/link";
import type { NavItem } from "@/components/shells/shell-types";

type PortalNavProps = {
  items: NavItem[];
};

export function PortalNav({ items }: PortalNavProps) {
  return (
    <nav className="flex min-w-max gap-2 px-4 py-2">
      {items.map((item) => (
        <Link
          key={item.href}
          href={item.href}
          className="rounded-full border px-3 py-1.5 text-sm"
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
