import { apiEndpoints } from "@/lib/api/endpoints";
import { apiPost } from "../api/request-helpers";

export async function logoutRequest() {
  return apiPost<void>(apiEndpoints.auth.logout);
}
