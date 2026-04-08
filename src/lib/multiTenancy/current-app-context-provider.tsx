"use client";

import { CurrentAppContext } from "@/types/current-app-context";
import * as React from "react";

const CurrentAppContextReact = React.createContext<CurrentAppContext | null>(
  null,
);

type CurrentAppContextProviderProps = {
  value: CurrentAppContext;
  children: React.ReactNode;
};

export function CurrentAppContextProvider({
  value,
  children,
}: CurrentAppContextProviderProps) {
  return (
    <CurrentAppContextReact.Provider value={value}>
      {children}
    </CurrentAppContextReact.Provider>
  );
}

export function useCurrentAppContext() {
  const context = React.useContext(CurrentAppContextReact);

  if (!context) {
    throw new Error(
      "useCurrentAppContext must be used inside CurrentAppContextProvider",
    );
  }

  return context;
}
