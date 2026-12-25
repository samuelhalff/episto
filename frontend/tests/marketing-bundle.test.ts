import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { MARKETING_CLIENT_NAMESPACES } from "../src/i18n/marketing-messages";
import {
  collectClientGraph,
  MARKETING_ENTRIES,
  srcRoot,
} from "../test/helpers/marketing-graph";

/**
 * Static guard for the marketing/application split (the post-build companion
 * is ci/check-marketing-bundle.mjs, which inspects the real chunks).
 *
 * Walks the import graph from every marketing route, its layouts and its
 * boundaries, following the "use client" boundary the way the bundler does:
 * everything a client module imports statically ships in the page's first-load
 * JavaScript. Dynamic `import()` is a separate chunk and is not followed.
 */

/** Application or content modules that must never reach marketing client JS. */
const FORBIDDEN_CLIENT_MODULES = [
  "lib/landing-content.ts",
  "lib/landing/de.ts",
  "lib/landing/fr.ts",
  "lib/landing/it.ts",
  "lib/query-client.tsx",
  "hooks/use-api.ts",
  "hooks/use-session.ts",
  "hooks/use-draft.ts",
  "hooks/use-pricing.ts",
  "components/ui/AppToaster.tsx",
  "components/ui/ApplicationProviders.tsx",
  "components/feedback/FeedbackDialog.tsx",
  "components/product/ResumeDraftPrompt.tsx",
];

/** Package specifiers that must never reach marketing client JS. */
const FORBIDDEN_PACKAGES = [
  "@tanstack/react-query",
  "framer-motion",
  "sonner",
  "zod",
  // The package root re-exports every zod schema; use a subpath instead.
  "@episto/shared",
  "@episto/shared/contracts",
  "@episto/shared/schemas",
];

const graph = collectClientGraph(MARKETING_ENTRIES);

describe("marketing client bundle (static import graph)", () => {
  it("sees the marketing client islands (walker sanity check)", () => {
    expect(graph.modules).toContain("components/marketing/Header.tsx");
    expect(graph.modules).toContain("components/layout/SiteMenuPanel.tsx");
  });

  it("keeps application and guide-content modules out of marketing pages", () => {
    const leaked = FORBIDDEN_CLIENT_MODULES.filter((module) => graph.modules.has(module));
    expect(leaked).toEqual([]);
  });

  it("keeps application-only packages out of marketing pages", () => {
    const leaked = FORBIDDEN_PACKAGES.filter((pkg) => graph.packages.has(pkg)).map(
      (pkg) => `${pkg} <- ${graph.packages.get(pkg)}`,
    );
    expect(leaked).toEqual([]);
  });

  it("only reads message namespaces the locale layout sends to the browser", () => {
    const allowed = new Set<string>(MARKETING_CLIENT_NAMESPACES);
    const problems: string[] = [];
    for (const module of graph.modules) {
      const source = readFileSync(path.join(srcRoot, module), "utf8");
      if (/\buseMessages\s*\(/.test(source)) problems.push(`${module}: useMessages()`);
      for (const call of source.matchAll(/\buseTranslations\s*\(\s*([^)]*)\)/g)) {
        const argument = (call[1] ?? "").trim();
        const namespace = /^["']([^"'.]+)[^"']*["']$/.exec(argument)?.[1];
        if (!namespace) problems.push(`${module}: useTranslations(${argument})`);
        else if (!allowed.has(namespace)) problems.push(`${module}: ${namespace}`);
      }
    }
    expect(problems).toEqual([]);
  });

  it("gives every application route group the full dictionary and providers", () => {
    for (const group of ["draft", "resume", "admin"]) {
      const layout = readFileSync(
        path.join(srcRoot, `app/[locale]/${group}/layout.tsx`),
        "utf8",
      );
      expect(layout, group).toContain("<ApplicationShell>");
    }
  });
});
