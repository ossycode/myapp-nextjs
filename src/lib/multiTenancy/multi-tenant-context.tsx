"use client";

import * as React from "react";
import type {
  MultiTenantContextValue,
  OrganizationSummary,
  MultiTenancyMode,
} from "./multi-tenant-types";

const MultiTenantContext = React.createContext<MultiTenantContextValue | null>(
  null,
);

type MultiTenantProviderProps = {
  mode: MultiTenancyMode;
  activeOrganizationId?: string;
  activeOrganizationName?: string;
  activeMultiTenantSlug?: string;
  organizations?: OrganizationSummary[];
  children: React.ReactNode;
};

export function MultiTenantProvider({
  mode,
  activeOrganizationId,
  activeOrganizationName,
  activeMultiTenantSlug,
  organizations = [],
  children,
}: MultiTenantProviderProps) {
  const value = React.useMemo<MultiTenantContextValue>(
    () => ({
      mode,
      isEnabled: mode !== "none",
      activeOrganizationId,
      activeOrganizationName,
      activeMultiTenantSlug,
      organizations,
      canSwitchOrganization:
        mode === "selected-org" && organizations.length > 1,
    }),
    [
      mode,
      activeOrganizationId,
      activeOrganizationName,
      activeMultiTenantSlug,
      organizations,
    ],
  );

  return (
    <MultiTenantContext.Provider value={value}>
      {children}
    </MultiTenantContext.Provider>
  );
}

export function useMultiTenantContext() {
  const context = React.useContext(MultiTenantContext);

  if (!context) {
    throw new Error(
      "useMultiTenantContext must be used inside MultiTenantProvider",
    );
  }

  return context;
}
