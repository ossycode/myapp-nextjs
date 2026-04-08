import { createQueryKeys } from "@/lib/react-query/create-query-key";

export const authKeys = createQueryKeys("auth", {
  me: () => [],
  emailAvailability: (email: string) => [email],
});
