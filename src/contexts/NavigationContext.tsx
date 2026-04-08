"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useTransition,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { useIsFetching, useIsMutating } from "@tanstack/react-query";
import LoaderOverlay from "@/components/shared/LoaderOverlay";

type NavigationContextValue = {
  navigate: (
    url?: string,
    opts?: { replace?: boolean; silent?: boolean; back?: true },
  ) => void;
  isRouteBusy: boolean;
  fetchingCount: number;
  mutatingCount: number;
  isFetchingBusy: boolean;
  isMutatingBusy: boolean;
  isBusy: boolean;
};

type NavigationProviderProps = {
  children: ReactNode;
  showGlobalOverlay?: boolean;
  lockScrollOnBusy?: boolean;
};

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function NavigationProvider({
  children,
  showGlobalOverlay = true,
  lockScrollOnBusy = false,
}: NavigationProviderProps) {
  const router = useRouter();
  const [isRouteBusy, startTransition] = useTransition();

  const fetchingCount = useIsFetching({
    predicate: (query) => {
      const meta = query.meta ?? query.options?.meta;
      return meta?.loaderBehavior === "global";
    },
  });

  const mutatingCount = useIsMutating({
    predicate: (mutation) => {
      const meta = mutation.meta ?? mutation.options?.meta;
      return meta?.loaderBehavior === "global";
    },
  });

  const isFetchingBusy = fetchingCount > 0;
  const isMutatingBusy = mutatingCount > 0;
  const isBusy = isRouteBusy || isFetchingBusy || isMutatingBusy;

  const showOverlay = showGlobalOverlay && isRouteBusy;
  const canUsePortal = typeof document !== "undefined";

  const navigate = useCallback<NavigationContextValue["navigate"]>(
    (url, opts) => {
      if (opts?.silent) {
        if (opts.back) {
          router.back();
          return;
        }

        if (!url) return;

        if (opts.replace) router.replace(url);
        else router.push(url);

        return;
      }

      startTransition(() => {
        if (opts?.back) {
          router.back();
          return;
        }

        if (!url) return;

        if (opts?.replace) router.replace(url);
        else router.push(url);
      });
    },
    [router, startTransition],
  );

  useEffect(() => {
    if (!lockScrollOnBusy) return;

    document.body.style.overflow = isBusy ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [isBusy, lockScrollOnBusy]);

  const value = useMemo<NavigationContextValue>(
    () => ({
      navigate,
      isRouteBusy,
      fetchingCount,
      mutatingCount,
      isFetchingBusy,
      isMutatingBusy,
      isBusy,
    }),
    [
      navigate,
      isRouteBusy,
      fetchingCount,
      mutatingCount,
      isFetchingBusy,
      isMutatingBusy,
      isBusy,
    ],
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}
      {showOverlay && canUsePortal
        ? createPortal(<LoaderOverlay />, document.body)
        : null}
    </NavigationContext.Provider>
  );
}

export function useNavigation() {
  const context = useContext(NavigationContext);

  if (!context) {
    throw new Error("useNavigation must be used within a NavigationProvider");
  }

  return context;
}
