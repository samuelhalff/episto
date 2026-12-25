/**
 * Crawler consistency over every sitemap URL (unit-level crawl: the routes'
 * own generateMetadata, without a backend).
 *
 * - each sitemap URL is its page's canonical;
 * - hreflang alternates point only at sitemap URLs, reciprocally, with an
 *   x-default;
 * - the sitemap carries only documented editorial dates;
 * - Help metadata stays descriptive in every locale;
 * - template-page breadcrumbs say the same thing visibly and in JSON-LD.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

import liveFixture from "./fixtures/public-pricing-live.json";

vi.mock("next-intl/server", async () => {
  const { readFileSync } = await import("node:fs");
  const { join, sep } = await import("node:path");
  const frontendRoot = process.cwd().endsWith(`${sep}frontend`)
    ? process.cwd()
    : join(process.cwd(), "frontend");
  const load = (locale: string) =>
    JSON.parse(
      readFileSync(join(frontendRoot, "src", "messages", `${locale}.json`), "utf8"),
    ) as Record<string, unknown>;
  const lookup = (source: unknown, keyPath: string) =>
    keyPath.split(".").reduce<unknown>((value, segment) => {
      if (!value || typeof value !== "object") return undefined;
      return (value as Record<string, unknown>)[segment];
    }, source);

  return {
    async getTranslations({ locale, namespace }: { locale: string; namespace?: string }) {
      const messages = load(locale);
      const base = namespace ? lookup(messages, namespace) : messages;
      return (key: string) => {
        const value = lookup(base, key);
        if (typeof value !== "string") throw new Error(`Missing translation: ${key}`);
        return value;
      };
    },
  };
});

vi.mock("../src/i18n/navigation", async () => {
  const React = await import("react");
  return {
    Link: ({ href, children, ...props }: Record<string, unknown>) =>
      React.createElement(
        "a",
        { href: typeof href === "string" ? href : String(href ?? "#"), ...props },
        children as React.ReactNode,
      ),
  };
});

vi.mock("../src/components/marketing/LegalPageLayout", () => ({
  LegalPageLayout: ({ children }: { children: React.ReactNode }) => <main>{children}</main>,
  LegalPageHeader: ({ title }: { title: string }) => <h1>{title}</h1>,
}));

vi.mock("../src/components/marketing/MarketingLayout", async () => {
  const React = await import("react");
  return {
    MarketingLayout: ({ children }: { children: React.ReactNode }) =>
      React.createElement("main", null, children),
  };
});

// The shared letter journey (client translations) is not part of the crawler
// checks; its own guard is letter-journey-guard.test.ts.
vi.mock("../src/components/marketing/LetterJourney", () => ({
  LetterJourney: () => null,
}));

vi.mock("../src/components/marketing/JsonLd", async () => {
  const React = await import("react");
  return {
    JsonLd: ({ data }: { data: unknown }) =>
      React.createElement("script", {
        type: "application/ld+json",
        dangerouslySetInnerHTML: { __html: JSON.stringify(data) },
      }),
  };
});

import sitemap from "../src/app/sitemap";
import { routing } from "../src/i18n/routing";
import { LANDING_LOCALES, LANDING_SLUGS } from "../src/lib/landing-content";

globalThis.React = React;

const SITE = "https://example.test";
const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");

function must<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) throw new Error("expected a value");
  return value;
}

type Metadata = {
  alternates?: { canonical?: string; languages?: Record<string, string> };
  description?: string;
  title?: string;
};
type Params = { params: Promise<Record<string, string>> };
type PageModule = { generateMetadata: (input: Params) => Promise<Metadata> };

const STATIC_PAGES: Record<string, () => Promise<PageModule>> = {
  "": () => import("../src/app/[locale]/page"),
  "/pricing": () => import("../src/app/[locale]/pricing/page"),
  "/help": () => import("../src/app/[locale]/help/page"),
  "/privacy": () => import("../src/app/[locale]/privacy/page"),
  "/terms": () => import("../src/app/[locale]/terms/page"),
  "/imprint": () => import("../src/app/[locale]/imprint/page"),
  "/signature-requirements": () => import("../src/app/[locale]/signature-requirements/page"),
  "/vorlagen": () => import("../src/app/[locale]/vorlagen/page"),
};

async function metadataFor(url: string): Promise<Metadata> {
  const match = new URL(url).pathname.match(/^\/([a-z]{2}-CH)(\/.*)?$/);
  if (!match) throw new Error(`Unexpected sitemap URL ${url}`);
  const locale = must(match[1]);
  const rest = match[2] ?? "";
  const slugMatch = rest.match(/^\/vorlagen\/([a-z0-9-]+)$/);
  const page = slugMatch
    ? await import("../src/app/[locale]/vorlagen/[slug]/page")
    : await STATIC_PAGES[rest]?.();
  if (!page) throw new Error(`No route module for ${url}`);
  const params = slugMatch ? { locale, slug: must(slugMatch[1]) } : { locale };
  return page.generateMetadata({ params: Promise.resolve(params) });
}

describe("sitemap crawl", () => {
  const entries = sitemap();
  const urls = new Set(entries.map((entry) => entry.url));

  it("lists every marketing route once", () => {
    const expected =
      Object.keys(STATIC_PAGES).filter((route) => route !== "/vorlagen").length *
        routing.locales.length +
      LANDING_LOCALES.length * (1 + LANDING_SLUGS.length);
    expect(entries).toHaveLength(expected);
    expect(urls.size).toBe(entries.length);
  });

  it("uses real editorial dates, with no build-time fallback", () => {
    const revision = (path: string) =>
      must(entries.find((entry) => entry.url.endsWith(path))).lastModified;
    expect(revision("/de-CH/vorlagen/handyabo-kuendigen")).toBe("2026-07-25");
    expect(revision("/fr-CH/vorlagen/handyabo-kuendigen")).toBe("2026-07-27");
    expect(revision("/it-CH/vorlagen/abo-kuendigen")).toBe("2026-12-25");
    expect(revision("/en-CH/terms")).toBe("2026-07-23");
    for (const { lastModified } of entries) {
      expect(lastModified).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(Date.parse(String(lastModified))).toBeLessThanOrEqual(Date.now());
    }
  });

  it("gives every URL a self canonical and reciprocal, in-sitemap hreflang", async () => {
    const problems: string[] = [];
    const metadata = new Map<string, Metadata>();
    for (const url of urls) metadata.set(url, await metadataFor(url));

    for (const [url, meta] of metadata) {
      if (meta.alternates?.canonical !== url) problems.push(`${url}: canonical ${meta.alternates?.canonical}`);
      const languages = meta.alternates?.languages ?? {};
      if (!languages["x-default"]) problems.push(`${url}: no x-default`);
      for (const [hreflang, target] of Object.entries(languages)) {
        if (!urls.has(target)) {
          problems.push(`${url}: ${hreflang} -> ${target} not in sitemap`);
          continue;
        }
        if (hreflang === "x-default") continue;
        const back = Object.values(metadata.get(target)?.alternates?.languages ?? {});
        if (!back.includes(url)) problems.push(`${url}: ${target} does not link back`);
      }
      if (!meta.title || !meta.description) problems.push(`${url}: missing title/description`);
    }
    expect(problems).toEqual([]);
  });
});

describe("Help metadata", () => {
  it.each([...routing.locales])("%s describes the questions the page answers", (locale) => {
    const messages = JSON.parse(
      readFileSync(path.join(repoRoot, "frontend/src/messages", `${locale}.json`), "utf8"),
    ) as { seo: { help: { title: string; description: string } } };
    const { title, description } = messages.seo.help;
    expect(title.length).toBeLessThanOrEqual(60);
    expect(description.length).toBeGreaterThanOrEqual(120);
    expect(description.length).toBeLessThanOrEqual(160);
  });
});

describe("template-page breadcrumbs", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each(LANDING_LOCALES.flatMap((locale) => LANDING_SLUGS.map((slug) => [locale, slug])))(
    "%s/%s: visible trail equals BreadcrumbList",
    async (locale, slug) => {
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue({ ok: true, json: async () => liveFixture }),
      );
      const { default: LandingPageRoute } = await import(
        "../src/app/[locale]/vorlagen/[slug]/page"
      );
      const element = await LandingPageRoute({
        params: Promise.resolve({ locale: locale as never, slug }),
      });
      const markup = renderToStaticMarkup(element);

      const nav = markup.match(/<nav aria-label="[^"]+">([\s\S]*?)<\/nav>/)?.[1] ?? "";
      const visible = [...nav.matchAll(/<(?:a|span)[^>]*>([^<]+)<\/(?:a|span)>/g)]
        .map((match) => must(match[1]).trim())
        .filter((name) => name !== "/");

      const scripts = [
        ...markup.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g),
      ].flatMap((match) => [JSON.parse(must(match[1]))].flat());
      const article = scripts.find((node) => node["@type"] === "Article");
      if (article) {
        const entry = must(sitemap().find((item) => item.url === article.url));
        expect(article.dateModified).toBeDefined();
        expect(article.dateModified).toBe(entry.lastModified);
      }
      const list = scripts.find(
        (node: { "@type"?: string }) => node["@type"] === "BreadcrumbList",
      ) as { itemListElement: Array<{ name: string; item: string }> };
      const decode = (value: string) =>
        value.replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/&quot;/g, '"');

      expect(visible.map(decode)).toEqual(list.itemListElement.map((item) => item.name));
      expect(must(list.itemListElement.at(-1)).item).toBe(`${SITE}/${locale}/vorlagen/${slug}`);
      expect(nav).toContain('aria-current="page"');
    },
  );
});

// Conservative default (25.12.2026): the residential lease guide never links
// into the send flow and shows no send price; every other drafting guide does.
describe("self-send guide rendering", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each(LANDING_LOCALES.flatMap((locale) => [[locale, "wohnung-kuendigen"], [locale, "abo-kuendigen"]]))(
    "%s/%s: send-flow links only on guides users may send through episto",
    async (locale, slug) => {
      vi.stubGlobal(
        "fetch",
        vi.fn().mockResolvedValue({ ok: true, json: async () => liveFixture }),
      );
      const { default: LandingPageRoute } = await import(
        "../src/app/[locale]/vorlagen/[slug]/page"
      );
      const markup = renderToStaticMarkup(
        await LandingPageRoute({ params: Promise.resolve({ locale: locale as never, slug }) }),
      );
      const sendLinks = markup.match(/href="[^"]*\/draft\/new[^"]*"/g) ?? [];
      if (slug === "wohnung-kuendigen") {
        expect(sendLinks).toEqual([]);
        expect(markup).not.toMatch(/CHF\s?\d/);
        expect(markup).toMatch(/href="[^"]*\/signature-requirements\?guide=wohnung-kuendigen"/);
      } else {
        expect(sendLinks.length).toBeGreaterThan(0);
      }
    },
  );
});

describe("first drafting action", () => {
  afterEach(() => { vi.unstubAllGlobals(); });

  it.each(LANDING_LOCALES)("%s shows the tariff, form limits and delivery choice before drafting", async (locale) => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, json: async () => liveFixture }));
    const { default: hub } = await import("../src/app/[locale]/vorlagen/page");
    const { default: guide } = await import("../src/app/[locale]/vorlagen/[slug]/page");
    const hubHtml = renderToStaticMarkup(await hub({ params: Promise.resolve({ locale }) }));
    const beforeAction = hubHtml.split('href="/draft/new"')[0] ?? "";
    expect(beforeAction.indexOf('href="/vorlagen/abo-kuendigen"')).toBeGreaterThan(0);
    expect(beforeAction.indexOf('href="/vorlagen/abo-kuendigen"')).toBeLessThan(beforeAction.indexOf("data-price-facts"));
    expect(beforeAction).toContain("#art_74");
    expect(beforeAction).toContain(liveFixture.standard.displayPrice);
    expect(beforeAction).toContain(liveFixture.registered.displayPrice);

    const renderGuide = async (slug: string) =>
      renderToStaticMarkup(await guide({ params: Promise.resolve({ locale, slug }) }));
    const objection = await renderGuide("einsprache-erheben");
    const actions = objection.split('href="/draft/new?template=einsprache-erheben"');
    expect(actions).toHaveLength(4);
    expect(actions[0]).toContain('href="/signature-requirements?guide=einsprache-erheben"');
    expect(actions[0]).toContain('data-price-facts="available"');
    const { dispatchNotice, getLandingPage, guideAction, LANDING_UI } = await import("../src/lib/landing-content");
    expect(hubHtml).toMatch(new RegExp(`<h2[^>]*>${LANDING_UI[locale].hubGuidesTitle}</h2>`));
    for (const slug of ["einsprache-erheben", "beschwerde-schreiben", "einschreiben-online", "abo-kuendigen"]) {
      const html = await renderGuide(slug);
      const intro = (html.split("</h1>")[1] ?? "").split('href="/draft/new')[0] ?? "";
      const answer = must(getLandingPage(locale, slug)).quickAnswer;
      const decoded = intro.replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&quot;/g, '"');
      expect(decoded).toContain(answer);
      expect(decoded.indexOf(answer)).toBeLessThan(decoded.indexOf("data-price-facts"));
      expect(decoded).toContain(dispatchNotice[locale]);
      expect(html).toContain(must(guideAction(locale, slug)));
      if (slug !== "einschreiben-online") {
        expect(html).toMatch(/<blockquote[^>]*>[^<]+<\/blockquote><\/figure><a href="\/draft\/new\?template=/);
      }
      if (slug === "einsprache-erheben" || slug === "beschwerde-schreiben") {
        expect(html).toMatch(/PDF[^<]*5 M[Bo]/);
      }
    }
    const registered = await renderGuide("einschreiben-online");
    expect(registered.match(/href="\/draft\/new\?delivery=registered"/g)).toHaveLength(3);
  });
});

describe("signature detour", () => {
  it.each(LANDING_LOCALES)("returns to the originating %s guide and preserves eligible draft options", async (locale) => {
    const { default: signature } = await import("../src/app/[locale]/signature-requirements/page");
    const render = async (guide: string | string[]) => {
      const page = await signature({
        params: Promise.resolve({ locale }),
        searchParams: Promise.resolve({ guide }),
      });
      return renderToStaticMarkup(page);
    };
    for (const [slug, query] of [
      ["einsprache-erheben", "template=einsprache-erheben"],
      ["einschreiben-online", "delivery=registered"],
    ] as const) {
      const html = await render(slug);
      expect(html).toContain(`href="/vorlagen/${slug}"`);
      expect(html).toContain(`href="/draft/new?${query}"`);
    }
    const lease = await render("wohnung-kuendigen");
    expect(lease).toContain('href="/vorlagen/wohnung-kuendigen"');
    expect(lease).not.toContain("/draft/new");
    for (const invalid of ["https://example.invalid", ["abo-kuendigen", "einschreiben-online"]]) {
      expect(await render(invalid)).not.toMatch(/example\.invalid|\/vorlagen\/|\/draft\/new/);
    }
  });
});
