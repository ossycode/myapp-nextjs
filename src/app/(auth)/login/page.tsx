import { AuthShell } from "@/components/shells/auth-shell";
import { appConfig } from "@/config/app.config";

export default function LoginPage() {
  return (
    <AuthShell
      branding={{
        appName: appConfig.branding.appName,
        logoText: appConfig.branding.logoText,
      }}
      title="Welcome back"
      subtitle="Sign in to continue"
    >
      <div>Login form here</div>
    </AuthShell>
  );
}
