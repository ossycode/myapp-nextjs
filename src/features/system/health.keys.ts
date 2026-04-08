import { createQueryKeys } from "@/lib/react-query/create-query-key";

export const healthKeys = createQueryKeys("health", {
  backend: () => [],
});
