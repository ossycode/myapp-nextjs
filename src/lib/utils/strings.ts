export function initialsFromName(fullName: string) {
  if (!fullName) return "?";

  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();

  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

export function humanize(value: string) {
  return value.replace(/[-_]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export function humanizeEnum(value: string) {
  return value
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2");
}

export function parseEmails(raw: string): string[] {
  const parts = raw
    .split(/[\n,;]/g)
    .map((s) => s.trim())
    .filter(Boolean);

  const seen = new Set<string>();
  const output: string[] = [];

  for (const email of parts) {
    const key = email.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      output.push(email);
    }
  }

  return output;
}
