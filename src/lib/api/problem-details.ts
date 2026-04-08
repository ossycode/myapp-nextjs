export type ProblemDetails = {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;
  errors?: Record<string, string[] | string>;
};

export function isProblemDetails(value: unknown): value is ProblemDetails {
  return (
    !!value &&
    typeof value === "object" &&
    ("title" in (value as Record<string, unknown>) ||
      "detail" in (value as Record<string, unknown>) ||
      "errors" in (value as Record<string, unknown>))
  );
}

export function firstValidationError(errors: unknown): string | null {
  if (!errors || typeof errors !== "object") return null;

  const map = errors as Record<string, unknown>;

  for (const key of Object.keys(map)) {
    const value = map[key];

    if (Array.isArray(value) && value.length > 0) {
      const first = value[0];
      if (typeof first === "string") return first;
    }

    if (typeof value === "string") {
      return value;
    }
  }

  return null;
}
