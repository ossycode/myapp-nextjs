"use client";

import * as React from "react";

type SidebarContextValue = {
  collapsed: boolean;
  setCollapsed: (value: boolean) => void;
  toggleCollapsed: () => void;
};

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

const STORAGE_KEY = "app-sidebar-collapsed";

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = React.useState(false);

  React.useEffect(() => {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === "true") setCollapsed(true);
  }, []);

  const updateCollapsed = React.useCallback((value: boolean) => {
    setCollapsed(value);
    window.localStorage.setItem(STORAGE_KEY, String(value));
  }, []);

  const toggleCollapsed = React.useCallback(() => {
    updateCollapsed(!collapsed);
  }, [collapsed, updateCollapsed]);

  const value = React.useMemo(
    () => ({
      collapsed,
      setCollapsed: updateCollapsed,
      toggleCollapsed,
    }),
    [collapsed, updateCollapsed, toggleCollapsed],
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = React.useContext(SidebarContext);

  if (!context) {
    throw new Error("useSidebar must be used inside SidebarProvider");
  }

  return context;
}
