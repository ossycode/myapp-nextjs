export type MultiTenancyMode = "none" | "selected-org" | "subdomain" | "path";

export type MultiTenantResolutionResult = {
  mode: MultiTenancyMode;
  multiTenantSlug?: string;
  organizationId?: string;
  organizationName?: string;
};

export type OrganizationSummary = {
  id: string;
  name: string;
  slug?: string;
};

export type MultiTenantContextValue = {
  mode: MultiTenancyMode;
  isEnabled: boolean;
  activeOrganizationId?: string;
  activeOrganizationName?: string;
  activeMultiTenantSlug?: string;
  organizations: OrganizationSummary[];
  canSwitchOrganization: boolean;
};
