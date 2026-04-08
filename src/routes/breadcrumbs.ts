/* eslint-disable @typescript-eslint/no-explicit-any */
import { buildRoute, RouteId, RoutePattern, routes } from "@/routes/generated";
import { humanize } from "@/lib/utils/strings";

const LABEL_OVERRIDES: Partial<Record<RouteId, string>> = {
  [RouteId.ROOT]: "Home",
};

type RouteNode = {
  id: RouteId;
  parent?: RouteId;
  label: string;
};

export type BreadcrumbItem = {
  label: string;
  href: string;
};

function defaultLabelFromPattern(pattern: RouteId): string {
  const parts = pattern.split("/").filter(Boolean);

  if (parts.length === 0) {
    return "Home";
  }

  const last = parts[parts.length - 1];

  if (last.startsWith(":") && parts.length >= 2) {
    const prev = parts[parts.length - 2];
    return humanize(prev);
  }
  return humanize(last.replace(/[:+*]/g, ""));
}

const ALL_ROUTE_IDS = Object.values(RouteId).filter(
  (value): value is RouteId => typeof value === "string",
);

const ROUTE_SET = new Set<RouteId>(ALL_ROUTE_IDS);

function findParentId(id: RouteId): RouteId | undefined {
  const parts = id.split("/").filter(Boolean);

  for (let i = parts.length - 1; i > 0; i--) {
    const candidate = ("/" + parts.slice(0, i).join("/")) as RouteId;
    if (ROUTE_SET.has(candidate)) {
      return candidate;
    }
  }

  return undefined;
}

const ROUTE_TREE: Partial<Record<RouteId, RouteNode>> = {};

for (const id of ALL_ROUTE_IDS) {
  ROUTE_TREE[id] = {
    id,
    parent: findParentId(id),
    label: LABEL_OVERRIDES[id] ?? defaultLabelFromPattern(id),
  };
}

function getParentChain(id: RouteId): RouteNode[] {
  const chain: RouteNode[] = [];
  let current = ROUTE_TREE[id];

  while (current) {
    chain.push(current);
    current = current.parent ? ROUTE_TREE[current.parent] : undefined;
  }

  return chain.reverse();
}

function patternScore(pattern: string) {
  const parts = pattern.split("/").filter(Boolean);
  const staticCount = parts.filter((p) => !p.startsWith(":")).length;
  const paramCount = parts.filter((p) => p.startsWith(":")).length;

  return staticCount * 1000 + parts.length * 10 - paramCount * 100;
}

function escapeRegex(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function patternToRegex(pattern: string) {
  const segments = pattern.split("/").filter(Boolean);

  if (segments.length === 0) {
    return { regex: /^\/$/, paramKeys: [] as string[] };
  }

  const paramKeys: string[] = [];

  const regexParts = segments.map((segment) => {
    if (!segment.startsWith(":")) {
      return escapeRegex(segment);
    }

    if (segment.endsWith("+")) {
      const key = segment.slice(1, -1);
      paramKeys.push(key);
      return "(.+)";
    }

    if (segment.endsWith("*")) {
      const key = segment.slice(1, -1);
      paramKeys.push(key);
      return "(.*)";
    }

    const key = segment.slice(1);
    paramKeys.push(key);
    return "([^/]+)";
  });

  return {
    regex: new RegExp(`^/${regexParts.join("/")}$`),
    paramKeys,
  };
}

function matchPattern(pathname: string) {
  const patterns = (Object.keys(routes) as RoutePattern[])
    .slice()
    .sort((a, b) => patternScore(b) - patternScore(a));

  for (const pattern of patterns) {
    const { regex, paramKeys } = patternToRegex(pattern);
    const match = pathname.match(regex);

    if (!match) continue;

    const params: Record<string, string | string[]> = {};

    paramKeys.forEach((key, index) => {
      const raw = match[index + 1] ?? "";

      if (pattern.includes(`:${key}+`) || pattern.includes(`:${key}*`)) {
        params[key] = raw ? raw.split("/").filter(Boolean) : [];
      } else {
        params[key] = raw;
      }
    });

    return {
      pattern: pattern as RouteId,
      params,
    };
  }

  return null;
}

const matchCache = new Map<
  string,
  { pattern: RouteId; params: Record<string, string | string[]> } | null
>();

export function cachedMatchPattern(pathname: string) {
  if (matchCache.has(pathname)) {
    return matchCache.get(pathname)!;
  }

  const result = matchPattern(pathname);
  matchCache.set(pathname, result);
  return result;
}

export function buildBreadcrumbs(
  pathname: string,
  labelsByParamKey?: Record<string, string>,
): BreadcrumbItem[] {
  const match = cachedMatchPattern(pathname);
  if (!match) return [];

  const { pattern, params } = match;
  const chain = getParentChain(pattern);

  return chain.map((node) => {
    let label = node.label;

    for (const key of Object.keys(params)) {
      if (node.id.includes(`:${key}`) && labelsByParamKey?.[key]) {
        label = labelsByParamKey[key];
      }
    }

    const href = buildMatchedRoute(node.id, params);

    return { label, href };
  });
}

function buildMatchedRoute(routeId: RouteId, params: Record<string, unknown>) {
  return buildRoute(routeId as any, params as any);
}
