import { useQuery } from "@tanstack/react-query";
import { healthQueries } from "../health.queries";

export function useBackendHealth(enabled = false) {
  return useQuery(healthQueries.backend(enabled));
}
