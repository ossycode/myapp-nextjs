import Link from "next/link";
import type { ReactNode } from "react";

type BrandLogoProps = {
  href?: string;
  text: string;
  icon?: ReactNode;
  className?: string;
};

export function BrandLogo({
  href = "/",
  text,
  icon,
  className,
}: BrandLogoProps) {
  return (
    <Link
      href={href}
      className={
        className ??
        "inline-flex items-center gap-2 font-semibold tracking-tight"
      }
    >
      {icon}
      <span>{text}</span>
    </Link>
  );
}
