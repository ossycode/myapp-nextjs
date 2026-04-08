export type AppAccessMode = "internal" | "client" | "platform";

export type CurrentAppContext = {
  accessMode: AppAccessMode;
  organizationId?: string;
  organizationName?: string;
  multiTenantSlug?: string;
  clientProfileId?: string;
};
