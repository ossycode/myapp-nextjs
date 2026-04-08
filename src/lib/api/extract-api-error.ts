import axios, { AxiosError } from "axios";
import { firstValidationError, isProblemDetails } from "./problem-details";

export function isNetworkError(err: unknown) {
  return axios.isAxiosError(err) && !err.response;
}

export function extractApiError(err: unknown) {
  const ax = err as AxiosError;
  const status = ax.response?.status;
  const data = ax.response?.data as unknown;

  const message =
    (isProblemDetails(data) && (data.detail || data.title)) ||
    (isProblemDetails(data) &&
      data.errors &&
      firstValidationError(data.errors)) ||
    (Array.isArray(data) && typeof data[0] === "string" && data[0]) ||
    (typeof data === "string" && data) ||
    ax.message ||
    "Request failed";

  return {
    message,
    status,
    payload: data,
  };
}

export function getApiErrorMessage(err: unknown) {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as Record<string, unknown> | undefined;

    return (
      (typeof data?.detail === "string" && data.detail) ||
      (typeof data?.message === "string" && data.message) ||
      (typeof data?.title === "string" && data.title) ||
      `Request failed (${err.response?.status ?? "?"})`
    );
  }

  if (err instanceof Error) return err.message;
  return "Something went wrong";
}
