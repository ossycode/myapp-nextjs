export function toIntOrUndefined(value: unknown) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? Math.trunc(value) : undefined;
  }

  if (typeof value !== "string") return undefined;

  const normalized = value.replace(/,/g, "").trim();
  if (!normalized) return undefined;

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? Math.trunc(parsed) : undefined;
}

export function toFloatOrUndefined(value: unknown) {
  if (typeof value === "number") {
    return Number.isFinite(value) ? Math.round(value * 100) / 100 : undefined;
  }

  if (typeof value !== "string") return undefined;

  const normalized = value.replace(/,/g, "").trim();
  if (!normalized) return undefined;

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? Math.round(parsed * 100) / 100 : undefined;
}

export function emptyToUndefined<T>(value: T) {
  return value === "" ? undefined : value;
}

export function numberFromInput(value: unknown) {
  if (value === "" || value === undefined || value === null) return undefined;

  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}
