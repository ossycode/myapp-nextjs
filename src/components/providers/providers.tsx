"use client";

import { NavigationProvider } from "@/contexts/NavigationContext";
import { createQueryClient } from "@/lib/react-query/query-client";
import { QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => createQueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <NavigationProvider>
        {/* <SidebarProvider>{children}</SidebarProvider> */}
        {children}
      </NavigationProvider>
    </QueryClientProvider>
  );
}
