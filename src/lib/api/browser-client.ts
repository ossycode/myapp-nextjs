import { authConfig } from "@/config/auth.config";
import { envConfig } from "@/config/env.config";
import { authEvents } from "@/lib/events/auth-events";
import { createBrowserApiClient } from "./create-browser-api-client";

export const axiosClient = createBrowserApiClient({
  baseURL: envConfig.apiBaseUrl,
  withCredentials: true,
  refresh: {
    enabled: authConfig.enableRefreshOn401,
    endpoint: authConfig.refreshPath,
  },
  onUnauthorized: async () => {
    await authEvents.emitUnauthorized();
  },
  onRequest: async (config) => {
    // Optional future extension:
    // config.headers = config.headers ?? {};
    // config.headers["X-Organization-Id"] = getCurrentOrganizationId();

    return config;
  },
  onBackendDown: async () => {
    const { backendEvents } = await import("@/lib/events/backend-events");
    backendEvents.emitDown?.();
  },
});

//   },
//   shouldBypassRefresh: (url) => url.includes("/api/AgencyOnboarding/"),
