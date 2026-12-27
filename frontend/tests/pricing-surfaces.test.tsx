/**
 * The pages that print the raw pricing snapshot — the pricing page (tiers,
 * simulator, JSON-LD) and the home page (hero, closing band, JSON-LD) — are
 * rendered end to end from the route modules, with the backend response
 * stubbed. An untrusted snapshot (stale, incomplete, inconsistent) or no
 * snapshot at all must leave no amount anywhere and show the same fallback
 * sentences; a trusted one states only amounts derived from it.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { NextIntlClientProvider } from "next-intl";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { PublicPricingResponse } from "@episto/shared";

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

vi.mock("../src/components/marketing/MarketingLayout", async () => {
  const React = await import("react");
  return {
    MarketingLayout: ({ children }: { children: React.ReactNode }) =>
      React.createElement("main", null, children),
  };
});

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

import { routing } from "../src/i18n/routing";
import { getPricingCopy } from "../src/lib/pricing-copy";
import { derivePricingFacts, formatChf } from "../src/lib/pricing-facts";

globalThis.React = React;

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const AMOUNT = /CHF\s?\d|"price":\s*"\d/;

function clone(): PublicPricingResponse {
  return JSON.parse(JSON.stringify(liveFixture)) as PublicPricingResponse;
}

const UNTRUSTED: Record<string, PublicPricingResponse | null> = {
  stale: (() => {
    const pricing = clone();
    pricing.sync.freshness = "stale";
    return pricing;
  })(),
  "headline/matrix mismatch": (() => {
    // The case reproduced in review: a CHF 6.99 headline beside a CHF 4.55
    // simulator result.
    const pricing = clone();
    pricing.standard.totalCents = 699;
    pricing.standard.displayPrice = "CHF 6.99";
    return pricing;
  })(),
  "display string disagrees with cents": (() => {
    const pricing = clone();
    pricing.registered.displayPrice = "CHF 8.15";
    return pricing;
  })(),
  "short matrix": (() => {
    const pricing = clone();
    pricing.providerBreakdown.pageCountExamples.standard =
      pricing.providerBreakdown.pageCountExamples.standard.filter(
        (example) => example.pageCount <= 2,
      ) as never;
    return pricing;
  })(),
  unavailable: null,
};

function messagesFor(locale: string) {
  return JSON.parse(
    readFileSync(path.join(repoRoot, "frontend/src/messages", `${locale}.json`), "utf8"),
  ) as {
    marketing: { pricingFromFallback: string };
    pricing: { pricingUnavailableBody: string };
  } & Record<string, unknown>;
}

function stubBackend(pricing: PublicPricingResponse | null) {
  vi.stubGlobal(
    "fetch",
    pricing
      ? vi.fn().mockResolvedValue({ ok: true, json: async () => pricing })
      : vi.fn().mockRejectedValue(new Error("connection refused")),
  );
}

async function renderRoute(route: "home" | "pricing", locale: string) {
  const module =
    route === "home"
      ? await import("../src/app/[locale]/page")
      : await import("../src/app/[locale]/pricing/page");
  const element = await module.default({
    params: Promise.resolve({ locale: locale as never }),
  });
  return renderToStaticMarkup(
    <NextIntlClientProvider
      locale={locale}
      messages={messagesFor(locale)}
      timeZone="Europe/Zurich"
    >
      {element}
    </NextIntlClientProvider>,
  );
}

function textOf(markup: string) {
  return markup
    .replace(/<[^>]+>/g, " ")
    .replace(/&#x27;/g, "'")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/\s+/g, " ");
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe.each(Object.entries(UNTRUSTED))("%s snapshot", (_name, pricing) => {
  it("is refused by the derivation", () => {
    expect(derivePricingFacts(pricing)).toBeNull();
  });

  it.each([...routing.locales])(
    "%s: home and pricing page state no amount",
    async (locale) => {
      const messages = messagesFor(locale);
      for (const route of ["home", "pricing"] as const) {
        stubBackend(pricing);
        const markup = await renderRoute(route, locale);
        expect(markup, route).not.toMatch(AMOUNT);
        const text = textOf(markup);
        if (route === "home") {
          expect(text).toContain(messages.marketing.pricingFromFallback);
          expect(markup).not.toContain('href="/pricing#calculator"');
          expect(markup.split("</section>")[0]).toContain('href="/pricing"');
        } else expect(text).toContain(messages.pricing.pricingUnavailableBody);
      }
    },
  );
});

describe("live snapshot", () => {
  const facts = derivePricingFacts(clone());

  it.each([...routing.locales])(
    "%s: home and pricing page state the derived amounts only",
    async (locale) => {
      expect(facts).not.toBeNull();
      if (!facts) return;
      const allowed = new Set<string>();
      for (const kind of ["standard", "registered"] as const) {
        const delivery = facts[kind];
        for (let pages = 1; pages <= delivery.maxPages; pages += 1) {
          const example = clone().providerBreakdown.pageCountExamples[kind][pages - 1];
          if (example) allowed.add(formatChf(example.totalCents));
        }
        if (delivery.perPageCents !== null) allowed.add(formatChf(delivery.perPageCents));
      }
      const live = clone();
      for (const kind of ["standard", "registered"] as const) {
        allowed.add(formatChf(live[kind].providerQuotedCents));
        allowed.add(formatChf(live[kind].swissMailMarkupCents));
      }
      allowed.add(formatChf(live.registeredSurchargeCents));
      for (const route of ["home", "pricing"] as const) {
        stubBackend(clone());
        const markup = await renderRoute(route, locale);
        const text = textOf(markup);
        if (route === "home") {
          expect(markup.split("</section>")[0]).toContain('href="/pricing#calculator"');
          const hero = textOf(markup.split("</section>")[0]?.split("</h1>")[1] ?? "");
          expect(hero).toContain(formatChf(facts.registered.firstPageCents));
          const increment = facts.standard.perPageCents;
          if (increment === null) throw new Error("Expected a linear fixture");
          expect(hero).toContain(
            getPricingCopy(locale).perPage(formatChf(increment), facts.standard.maxPages),
          );
          expect(markup).toContain('href="/vorlagen/brief-an-behoerde"');
          expect(markup).toContain("#art_7");
        }
        if (route === "pricing") {
          const opening = textOf(
            (markup.split("</h1>")[1] ?? "").split('href="/draft/new"')[0] ?? "",
          );
          expect(opening).toMatch(/MWST|TVA|IVA|VAT/);
          // The amounts are stated once: in the tariff rows, ahead of the simulator.
          expect(opening).not.toMatch(AMOUNT);
          const tariff = textOf(
            (markup.split("</h1>")[1] ?? "").split('id="calculator"')[0] ?? "",
          );
          for (const kind of ["standard", "registered"] as const) {
            const amount = formatChf(facts[kind].firstPageCents);
            expect(tariff.split(amount).length - 1, amount).toBe(1);
          }
          expect(markup).toContain('id="calculator"');
          expect(markup).toContain('href="/draft/new?delivery=standard"');
        }
        expect(text, route).toContain(formatChf(facts.standard.firstPageCents));
        const stated = [...text.matchAll(/CHF\s?\d+\.\d{2}/g)].map((match) => match[0]);
        for (const amount of stated)
          expect(allowed, `${route}: ${amount}`).toContain(amount);
      }
    },
  );
});
