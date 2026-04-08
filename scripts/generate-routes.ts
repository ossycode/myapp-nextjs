// scripts/generate-routes.ts
//
// Usage:
//   npm i -D fast-glob tsx
//   npm run routes:generate
//
// Suggested package.json scripts:
//   "routes:generate": "tsx scripts/generate-routes.ts",
//   "routes:check": "tsx scripts/generate-routes.ts && git diff --exit-code src/routes/generated.ts"
//
// Generates:
//   src/routes/generated.ts

import fs from "node:fs";
import path from "node:path";
import fg from "fast-glob";

const APP_DIR = path.join(process.cwd(), "src/app");
const OUTPUT_FILE = path.join(process.cwd(), "src/routes/generated.ts");

// Route groups never affect the URL.
// Turn this on only if you want route-group names to influence enum keys.
const INCLUDE_ROUTE_GROUPS_IN_IDS = false;

type ParamKind = "single" | "catchAll" | "optionalCatchAll";

type RouteParam = {
  name: string;
  kind: ParamKind;
};

type RouteInfo = {
  filePath: string;
  patternKey: string; // e.g. "/users/:id"
  templateLiteral: string; // e.g. `/users/${encodeURIComponent(String(params.id))}`
  params: RouteParam[];
  idSegments: string[];
};

function isPageFile(filePath: string): boolean {
  return /(?:^|\/)page\.(tsx|ts|jsx|js)$/.test(filePath);
}

function stripPageSuffix(filePath: string): string {
  return filePath.replace(/\/page\.(tsx|ts|jsx|js)$/, "");
}

function normalizeSlashes(value: string): string {
  return value.replace(/\\/g, "/");
}

function toSafeIdentifierPart(value: string): string {
  return value
    .replace(/[^A-Za-z0-9]+/g, "_")
    .replace(/_+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toUpperCase();
}

function buildEnumKey(parts: string[]): string {
  const raw = parts.map(toSafeIdentifierPart).filter(Boolean).join("_");
  return raw || "ROOT";
}

function getParamType(param: RouteParam): string {
  switch (param.kind) {
    case "single":
      return "string | number";
    case "catchAll":
      return "readonly (string | number)[]";
    case "optionalCatchAll":
      return "readonly (string | number)[] | undefined";
    default:
      return "never";
  }
}

function buildParamTypeLiteral(params: RouteParam[]): string {
  if (params.length === 0) return "undefined";

  const fields = params
    .map((p) => `${JSON.stringify(p.name)}: ${getParamType(p)}`)
    .join("; ");

  return `{ ${fields} }`;
}

function buildTemplateSegment(param: RouteParam): string {
  switch (param.kind) {
    case "single":
      return `encodeURIComponent(String(params.${param.name}))`;

    case "catchAll":
      return `params.${param.name}.map((v) => encodeURIComponent(String(v))).join("/")`;

    case "optionalCatchAll":
      return `(params.${param.name} && params.${param.name}.length > 0 ? params.${param.name}.map((v) => encodeURIComponent(String(v))).join("/") : "")`;

    default:
      return `""`;
  }
}

function buildTemplateLiteral(templateSegments: string[]): string {
  if (templateSegments.length === 0) {
    return "`/`";
  }

  const parts = templateSegments.map((segment) => {
    const looksDynamic =
      segment.startsWith("encodeURIComponent(") ||
      segment.startsWith("params.") ||
      segment.startsWith("(params.");

    return looksDynamic ? segment : JSON.stringify(segment);
  });

  return (
    "`${'/' + [" + parts.join(", ") + "].filter((x) => x !== '').join('/')}`"
  );
}

function filePathToRouteInfo(filePath: string): RouteInfo | null {
  const normalized = normalizeSlashes(filePath);

  if (!isPageFile(normalized)) return null;

  const withoutPage = stripPageSuffix(normalized);
  const rawSegments = withoutPage.split("/").filter(Boolean);

  const params: RouteParam[] = [];
  const patternSegments: string[] = [];
  const templateSegments: string[] = [];
  const idSegments: string[] = [];

  for (const seg of rawSegments) {
    // Route groups: (marketing), (dashboard), etc.
    const routeGroupMatch = seg.match(/^\((.+)\)$/);
    if (routeGroupMatch) {
      if (INCLUDE_ROUTE_GROUPS_IN_IDS) {
        idSegments.push(routeGroupMatch[1]);
      }
      continue;
    }

    // Intercepting routes are not supported here
    if (/^\(\.{1,3}.+\)$/.test(seg)) {
      throw new Error(
        `Unsupported intercepting route segment "${seg}" in "${filePath}".`,
      );
    }

    // Optional catch-all: [[...slug]]
    const optionalCatchAllMatch = seg.match(/^\[\[\.\.\.(.+)\]\]$/);
    if (optionalCatchAllMatch) {
      const name = optionalCatchAllMatch[1];
      const param: RouteParam = { name, kind: "optionalCatchAll" };

      params.push(param);
      patternSegments.push(`:${name}*`);
      templateSegments.push(buildTemplateSegment(param));
      idSegments.push(name);
      continue;
    }

    // Catch-all: [...slug]
    const catchAllMatch = seg.match(/^\[\.\.\.(.+)\]$/);
    if (catchAllMatch) {
      const name = catchAllMatch[1];
      const param: RouteParam = { name, kind: "catchAll" };

      params.push(param);
      patternSegments.push(`:${name}+`);
      templateSegments.push(buildTemplateSegment(param));
      idSegments.push(name);
      continue;
    }

    // Single dynamic param: [id]
    const dynamicMatch = seg.match(/^\[(.+)\]$/);
    if (dynamicMatch) {
      const name = dynamicMatch[1];
      const param: RouteParam = { name, kind: "single" };

      params.push(param);
      patternSegments.push(`:${name}`);
      templateSegments.push(buildTemplateSegment(param));
      idSegments.push(name);
      continue;
    }

    // Static segment
    patternSegments.push(seg);
    templateSegments.push(seg);
    idSegments.push(seg);
  }

  const patternKey =
    patternSegments.length === 0 ? "/" : `/${patternSegments.join("/")}`;

  const templateLiteral = buildTemplateLiteral(templateSegments);

  return {
    filePath,
    patternKey,
    templateLiteral,
    params,
    idSegments,
  };
}

function generateFile(routes: RouteInfo[]): string {
  const lines: string[] = [];

  lines.push("/* AUTO-GENERATED FILE. DO NOT EDIT BY HAND. */");
  lines.push("// Run `pnpm routes:generate` to regenerate.");
  lines.push("");

  lines.push(
    "export type Primitive = string | number | boolean | null | undefined;",
  );
  lines.push("");

  lines.push("export enum RouteId {");
  for (const route of routes) {
    const enumKey = buildEnumKey(route.idSegments);
    lines.push(`  ${enumKey} = ${JSON.stringify(route.patternKey)},`);
  }
  lines.push("}");
  lines.push("");

  lines.push("export type RouteParamsMap = {");
  for (const route of routes) {
    lines.push(
      `  ${JSON.stringify(route.patternKey)}: ${buildParamTypeLiteral(route.params)};`,
    );
  }
  lines.push("};");
  lines.push("");

  lines.push("export type RouteIdToParams = {");
  lines.push("  [K in RouteId]: RouteParamsMap[K];");
  lines.push("};");
  lines.push("");

  lines.push("export const routes = {");
  for (const route of routes) {
    if (route.params.length === 0) {
      lines.push(
        `  ${JSON.stringify(route.patternKey)}: () => ${JSON.stringify(route.patternKey)},`,
      );
    } else {
      lines.push(
        `  ${JSON.stringify(route.patternKey)}: (params: ${buildParamTypeLiteral(route.params)}) => ${route.templateLiteral},`,
      );
    }
  }
  lines.push("} as const;");
  lines.push("");

  lines.push("export type RoutePattern = keyof typeof routes;");
  lines.push("");

  lines.push("export function buildRoute<K extends RouteId>(");
  lines.push("  routeId: K,");
  lines.push(
    "  ...args: RouteIdToParams[K] extends undefined ? [] : [params: RouteIdToParams[K]]",
  );
  lines.push("): string {");
  lines.push(
    "  const fn = routes[routeId as RoutePattern] as (...fnArgs: unknown[]) => string;",
  );
  lines.push("  return fn(...args);");
  lines.push("}");
  lines.push("");

  lines.push("export function buildRouteFromPattern<K extends RoutePattern>(");
  lines.push("  pattern: K,");
  lines.push(
    "  ...args: RouteParamsMap[K] extends undefined ? [] : [params: RouteParamsMap[K]]",
  );
  lines.push("): string {");
  lines.push(
    "  const fn = routes[pattern] as (...fnArgs: unknown[]) => string;",
  );
  lines.push("  return fn(...args);");
  lines.push("}");
  lines.push("");

  return lines.join("\n") + "\n";
}

async function main() {
  if (!fs.existsSync(APP_DIR)) {
    throw new Error(`App directory not found: ${APP_DIR}`);
  }

  const entries = await fg("**/page.@(ts|tsx|js|jsx)", {
    cwd: APP_DIR,
    onlyFiles: true,
    dot: false,
  });

  const routes: RouteInfo[] = [];
  const seenPatterns = new Map<string, string>();
  const seenEnumKeys = new Map<string, string>();

  for (const rel of entries) {
    const info = filePathToRouteInfo(rel);
    if (!info) continue;

    const existingPatternFile = seenPatterns.get(info.patternKey);
    if (existingPatternFile) {
      throw new Error(
        [
          `Duplicate route pattern detected: ${info.patternKey}`,
          `First:  ${existingPatternFile}`,
          `Second: ${info.filePath}`,
          "Resolve the duplicate before generating routes.",
        ].join("\n"),
      );
    }

    const enumKey = buildEnumKey(info.idSegments);
    const existingEnumKeyFile = seenEnumKeys.get(enumKey);
    if (existingEnumKeyFile) {
      throw new Error(
        [
          `Duplicate RouteId enum key detected: ${enumKey}`,
          `First:  ${existingEnumKeyFile}`,
          `Second: ${info.filePath}`,
          "Adjust your route structure or enum-key generation strategy.",
        ].join("\n"),
      );
    }

    seenPatterns.set(info.patternKey, info.filePath);
    seenEnumKeys.set(enumKey, info.filePath);
    routes.push(info);
  }

  routes.sort((a, b) => a.patternKey.localeCompare(b.patternKey));

  const content = generateFile(routes);

  fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
  fs.writeFileSync(OUTPUT_FILE, content, "utf8");

  console.log(`Generated ${OUTPUT_FILE} with ${routes.length} route(s).`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
