import { buildMetadata } from "@/lib/seo/build-metadata";
import type { Metadata } from "next";

export const metadata: Metadata = buildMetadata({
  title: "Authentication",
  noIndex: true,
});

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
