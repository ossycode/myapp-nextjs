import { envConfig } from "./env.config";

export type MultiTenancyMode = "none" | "selected-org" | "subdomain" | "path";

export const appConfig = {
  branding: {
    appName: "My App",
    appDescription: "Reusable SaaS frontend template",
    companyName: "My Company",
    supportEmail: "support@example.com",
    logoText: "My App",
  },

  features: {
    enableMarketing: true,
    enableBilling: false,
    enablePortal: false,
    enableBackendGate: false,
  },
  seo: {
    siteUrl: envConfig.siteUrl,
    locale: "en_GB",
    keywords: ["saas", "dashboard", "template", "react", "nextjs"],
    creator: "My Company",
    defaultOgImage: "/og-image.png",
    twitterCard: "summary_large_image",
  },
  urls: {
    marketingSiteUrl: "http://localhost:3000",
    appBasePath: "/app",
    portalBasePath: "/portal",
  },
  multiTenancy: {
    mode: "none" as MultiTenancyMode,
    rootDomain: "example.com",
    rootHosts: ["example.com", "www.example.com"],
    multiTenantPathPrefix: "/t",
  },

  middleware: {
    publicPrefixes: ["/_next", "/assets", "/favicon.ico", "/api/auth"],
  },
} as const;
