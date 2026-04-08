import { Primitive } from ".";

export function withQuery(
  url: string,
  query?: Record<string, Primitive | undefined>,
): string {
  if (!query) return url;

  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(query)) {
    if (v === undefined || v === null || v === "") continue;
    sp.set(k, String(v));
  }

  const qs = sp.toString();
  return qs ? `${url}?${qs}` : url;
}
