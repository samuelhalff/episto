import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  pickMarketingMessages,
  MARKETING_CLIENT_NAMESPACES,
} from "../src/i18n/marketing-messages";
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
  "lib/landing-ui.ts",
  "lib/landing/en.ts",
  "lib/landing/en-requests.ts",
  "lib/landing/en-postal.ts",
  "lib/landing/samples.ts",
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
  // Menus load on first use (LanguageMenuButton, Header's MobileNavSheet).
  "components/marketing/LanguageSwitcher.tsx",
  "components/layout/SiteMenuPanel.tsx",
  "components/ui/sheet.tsx",
  "components/ui/dropdown-menu.tsx",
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
  // Dialog and dropdown (with its positioning library): loaded on first use.
  "@radix-ui/react-dialog",
  "@radix-ui/react-dropdown-menu",
];

/**
 * Every chunk a marketing page may load after hydration, with what triggers
 * it. None of them runs for a first-time visitor who does nothing: anything
 * loaded unconditionally on mount belongs in the first-load budget (and in the
 * server HTML), not behind an `import()`.
 */
const ON_DEMAND_IMPORTS: Record<string, string> = {
  "components/product/ResumeDraftPromptIsland.tsx":
    "returning visitors only (ResumeDraftPromptGate checks the local hint first)",
  "components/feedback/FeedbackDialog.tsx": "opened by a click on the feedback button",
  "components/marketing/NotFoundTemplateSuggestions.tsx": "root 404 page only",
  "components/marketing/MobileNavSheet.tsx": "opened by a tap on the mobile menu button",
  "components/marketing/LanguageSwitcher.tsx":
    "language menu, fetched on the first hover, focus or click of its button",
  // instrumentation-client.ts: error reporting after first paint, and only when
  // NEXT_PUBLIC_SENTRY_DSN is set at build time (no deploy config sets it).
  "@sentry/nextjs": "error reporting, only with a frontend Sentry DSN",
};

const graph = collectClientGraph(MARKETING_ENTRIES);

describe("marketing client bundle (static import graph)", () => {
  it("keeps the loading skeleton and static pricing copy off the marketing client", () => {
    expect(MARKETING_ENTRIES).not.toContain("app/[locale]/loading.tsx");
    expect(graph.modules).toContain("components/marketing/PricingSimulator.tsx");
    expect(graph.modules).not.toContain("components/marketing/PricingTiers.tsx");
    expect(graph.modules).not.toContain("components/marketing/PricingFaq.tsx");
    expect(MARKETING_CLIENT_NAMESPACES).not.toContain("letterJourney");
    expect(MARKETING_CLIENT_NAMESPACES).not.toContain("help");
  });

  it("sends only navigation copy from the marketing dictionary", () => {
    const nav = { templates: "Templates" };
    const marketing = { nav, homepage: { hero: "Server copy" } };
    expect(pickMarketingMessages({ marketing })).toEqual({ marketing: { nav } });
    for (const file of [
      "components/marketing/Header.tsx",
      "components/layout/SiteMenuPanel.tsx",
    ]) {
      const source = readFileSync(path.join(srcRoot, file), "utf8");
      const keys = [...source.matchAll(/\bt\("([^"]+)"/g)].map((match) => match[1]);
      expect(keys).toContain("nav.templates");
      expect(keys.every((key) => key?.startsWith("nav."))).toBe(true);
    }
  });

  it("sees the marketing client islands (walker sanity check)", () => {
    expect(graph.modules).toContain("components/marketing/Header.tsx");
    expect(graph.modules).toContain("components/marketing/LanguageMenuButton.tsx");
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

  it("loads nothing after hydration except declared on-demand chunks", () => {
    const undeclared = [...graph.dynamicImports]
      .filter(([target]) => !(target in ON_DEMAND_IMPORTS))
      .map(([target, from]) => `${target} <- ${from}`);
    expect(undeclared).toEqual([]);
  });

  it("never fetches or validates pricing in the browser (the server passes it checked)", () => {
    const leaked = [...graph.dynamicImports.keys()].filter(
      (target) => FORBIDDEN_PACKAGES.includes(target) || target.startsWith("hooks/"),
    );
    expect(leaked).toEqual([]);
    for (const module of graph.modules) {
      const source = readFileSync(path.join(srcRoot, module), "utf8");
      expect(source, module).not.toMatch(/["'`]\/v1\/pricing["'`]/);
    }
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
      expect(layout, group).toContain("<ApplicationShell params={params}>");
    }
  });
});
