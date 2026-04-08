import { appConfig } from "@/config/app.config";
import { PageContainer } from "./page-container";

export function ShellFooter() {
  return (
    <footer className="border-t">
      <PageContainer className="flex min-h-16 items-center justify-between py-6 text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} {appConfig.branding.companyName}
        </p>
        <p>{appConfig.branding.appName}</p>
      </PageContainer>
    </footer>
  );
}
