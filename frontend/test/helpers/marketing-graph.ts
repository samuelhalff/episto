import { existsSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Import-graph walker for the marketing routes, shared by the bundle and
 * accessibility guards. It follows the "use client" boundary the way the
 * bundler does: everything a client module imports statically ships in the
 * page's first-load JavaScript. Dynamic `import()` is a separate chunk and is
 * not followed. Type-only imports are erased and not followed either.
 */

export const srcRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../src");

export const MARKETING_ENTRIES = [
  "app/layout.tsx",
  "app/not-found.tsx",
  "app/[locale]/layout.tsx",
  "app/[locale]/error.tsx",
  // A shared loading boundary would stream the public page into a hidden div.
  ...(existsSync(path.join(srcRoot, "app/[locale]/loading.tsx")) ? ["app/[locale]/loading.tsx"] : []),
  "app/[locale]/not-found.tsx",
  "app/[locale]/page.tsx",
  "app/[locale]/pricing/page.tsx",
  "app/[locale]/vorlagen/page.tsx",
  "app/[locale]/vorlagen/[slug]/page.tsx",
  "app/[locale]/help/page.tsx",
  "app/[locale]/terms/page.tsx",
  "app/[locale]/privacy/page.tsx",
  "app/[locale]/imprint/page.tsx",
  "app/[locale]/signature-requirements/page.tsx",
];

const DYNAMIC_IMPORT = /\bimport\(\s*["']([^"']+)["']\s*\)/g;

const STATIC_IMPORT = /(?:^|[\s;])(?:import|export)\s+(type\s+)?(?:[^'";]*?\s+from\s+)?["']([^"']+)["']/g;

function resolveLocal(from: string, specifier: string): string | null {
  let base: string;
  if (specifier.startsWith("@/")) base = path.join(srcRoot, specifier.slice(2));
  else if (specifier.startsWith(".")) base = path.resolve(path.dirname(from), specifier);
  else return null;
  for (const suffix of ["", ".tsx", ".ts", "/index.tsx", "/index.ts"]) {
    const candidate = base + suffix;
    if (existsSync(candidate) && statSync(candidate).isFile()) return candidate;
  }
  return null;
}

export interface ClientGraph {
  /** Client modules (first-load JavaScript). */
  modules: Set<string>;
  /** Every module rendered by the routes, server or client. */
  allModules: Set<string>;
  packages: Map<string, string>;
  /**
   * Dynamic `import()` targets of client modules (local modules as paths
   * relative to src, packages as specifiers), with the importing module. Each
   * becomes a chunk the browser downloads when the call runs after hydration.
   */
  dynamicImports: Map<string, string>;
}

export function collectClientGraph(entries: string[]): ClientGraph {
  const modules = new Set<string>();
  const allModules = new Set<string>();
  const packages = new Map<string, string>();
  const dynamicImports = new Map<string, string>();
  const visited = new Set<string>();

  const walk = (file: string, inClient: boolean) => {
    const key = `${file}|${inClient}`;
    if (visited.has(key)) return;
    visited.add(key);
    const source = readFileSync(file, "utf8");
    const isClient = inClient || /^\s*["']use client["']/.test(source);
    allModules.add(path.relative(srcRoot, file));
    if (isClient) modules.add(path.relative(srcRoot, file));
    if (isClient) {
      for (const match of source.matchAll(DYNAMIC_IMPORT)) {
        const specifier = match[1] ?? "";
        const local = resolveLocal(file, specifier);
        const target = local ? path.relative(srcRoot, local) : specifier;
        if (!dynamicImports.has(target)) dynamicImports.set(target, path.relative(srcRoot, file));
      }
    }
    for (const match of source.matchAll(STATIC_IMPORT)) {
      if (match[1]) continue; // type-only imports are erased
      const specifier = match[2] ?? "";
      const local = resolveLocal(file, specifier);
      if (local) walk(local, isClient);
      else if (isClient && !specifier.startsWith(".") && !specifier.startsWith("@/")) {
        if (!packages.has(specifier)) packages.set(specifier, path.relative(srcRoot, file));
      }
    }
  };

  for (const entry of entries) walk(path.join(srcRoot, entry), false);
  return { modules, allModules, packages, dynamicImports };
}
