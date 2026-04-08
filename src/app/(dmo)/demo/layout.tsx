import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { buildMetadata } from "@/lib/seo/build-metadata";
import { PageContainer } from "@/components/shells/page-container";
import { DmoNav } from "@/components/demo/dmo-nav";

export const metadata: Metadata = buildMetadata({
  title: "DMO",
});

export default function DmoLayout({ children }: { children: React.ReactNode }) {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b">
        <PageContainer className="flex min-h-14 flex-col gap-3 py-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dmo" className="font-semibold">
              DMO
            </Link>
            <Link
              href="/"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              Back to site
            </Link>
          </div>
          <DmoNav />
        </PageContainer>
      </header>

      <main>
        <PageContainer className="py-8">{children}</PageContainer>
      </main>
    </div>
  );
}
