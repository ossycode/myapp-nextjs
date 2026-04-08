/* eslint-disable @typescript-eslint/no-explicit-any */
type SetFormError = (
  name: string,
  error: { type: string; message: string },
) => void;

export function applyProblemDetailsToForm(
  err: unknown,
  setError: SetFormError,
): string | null {
  const ax = err as {
    response?: { data?: any };
    data?: any;
    message?: string;
  };

  const data = ax?.response?.data ?? ax?.data ?? err;

  const errorsBag = data?.errors ?? data?.Extensions?.errors;

  if (errorsBag && typeof errorsBag === "object") {
    Object.entries(errorsBag).forEach(([key, messages]) => {
      const message = Array.isArray(messages) ? messages[0] : String(messages);
      const normalizedKey = key.charAt(0).toLowerCase() + key.slice(1);

      setError(normalizedKey, {
        type: "server",
        message,
      });
    });

    return null;
  }

  return data?.title || data?.message || ax?.message || "Request failed.";
}
