// export const userKeys = {
//   all: ["users"] as const,
//   lists: () => [...userKeys.all, "list"] as const,
//   //   list: (filters: UserListRequest) => [...userKeys.lists(), filters] as const,
//   details: () => [...userKeys.all, "detail"] as const,
//   detail: (id: string | number) => [...userKeys.details(), id] as const,
//   me: () => [...userKeys.all, "me"] as const,
// };

import { createQueryKeys } from "@/lib/react-query/create-query-key";

export const userKeys = createQueryKeys("users", {
  lists: () => [],
  // list: (filters: UserListRequest) => [filters],
  details: () => [],
  detail: (id: string | number) => [id],
  me: () => ["me"],
});
