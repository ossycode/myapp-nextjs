"use client";

import { ReactNode } from "react";
import LoaderOverlay from "../shared/LoaderOverlay";
import { DefaultBackendError } from "./backend-unavailable";
import { useBackendHealth } from "@/features/system/hooks/use-backend-health";

type BackendGateProps = {
  children: ReactNode;
  enabled?: boolean;
  loadingFallback?: ReactNode;
  errorFallback?: ReactNode;
};

export function BackendGate({
  children,
  enabled = true,
  loadingFallback = <LoaderOverlay />,
  errorFallback = <DefaultBackendError />,
}: BackendGateProps) {
  const { data, isLoading, isError } = useBackendHealth(enabled);

  if (!enabled) {
    return <>{children}</>;
  }

  if (isLoading) {
    return <>{loadingFallback}</>;
  }

  if (isError || data !== true) {
    return <>{errorFallback}</>;
  }

  return <>{children}</>;
}
