/**
 * One pricing source everywhere.
 *
 * Feeds one pricing snapshot fixture (live, changed, non-linear, stale,
 * broken, unavailable) through every surface that states an amount — the
 * template price block (visible HTML), the cost-FAQ answers (visible and
 * FAQPage JSON-LD), the Service offers, llms.txt and the server-rendered
 * pricing page — for every locale and delivery type, and checks they all state
 * exactly the amounts derived from that fixture, or none at all.
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import type { PublicPricingResponse } from "@episto/shared";

import liveFixture from "./fixtures/public-pricing-live.json";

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

import { PriceFactsBlock } from "../src/components/marketing/PriceFactsBlock";
import { PricingBreakdownSection } from "../src/components/marketing/PricingPageClient";
import { routing } from "../src/i18n/routing";
import { getLandingPage, LANDING_LOCALES, LANDING_SLUGS } from "../src/lib/landing-content";
import {
  getLandingOfferKinds,
  getLandingPriceBlockKinds,
  resolveLandingFaqs,
} from "../src/lib/landing-pricing";
import { isServiceGuideSlug } from "../src/lib/landing-routes";
import { buildLlmsTxt } from "../src/lib/llms-txt";
import { buildFaqJsonLd, buildServiceJsonLd } from "../src/lib/marketing-seo";
import {
  centsToDecimal,
  DELIVERY_KINDS,
  derivePricingFacts,
  formatChf,
  type DeliveryKind,
  type PricingFacts,
} from "../src/lib/pricing-facts";

globalThis.React = React;

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const AMOUNT = /CHF\s?\d/;

function must<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) throw new Error("expected a value");
  return value;
}

type Example = PublicPricingResponse["providerBreakdown"]["pageCountExamples"]["standard"][number];

function clone(): PublicPricingResponse {
  return JSON.parse(JSON.stringify(liveFixture)) as PublicPricingResponse;
}

function setTotals(pricing: PublicPricingResponse, kind: DeliveryKind, totals: number[]) {
  const examples: Example[] = totals.map((totalCents, index) => ({
    pageCount: index + 1,
    providerQuotedCents: 100,
    providerQuotedDisplayPrice: "CHF 1.00",
    totalCents,
    displayPrice: formatChf(totalCents),
    currency: "CHF",
  }));
  pricing.providerBreakdown.pageCountExamples[kind] = examples as never;
  pricing[kind].totalCents = must(totals[0]);
  pricing[kind].displayPrice = formatChf(must(totals[0]));
  return pricing;
}

function changedFixture() {
  const pricing = clone();
  setTotals(pricing, "standard", [612, 637, 662, 687, 712]);
  setTotals(pricing, "registered", [1288, 1313, 1338, 1363, 1388]);
  return pricing;
}

function nonLinearFixture() {
  const pricing = clone();
  setTotals(pricing, "registered", [915, 930, 960, 975, 990]);
  return pricing;
}

function staleFixture() {
  const pricing = clone();
  pricing.sync.freshness = "stale";
  return pricing;
}

function gapFixture() {
  const pricing = clone();
  pricing.providerBreakdown.pageCountExamples.standard =
    pricing.providerBreakdown.pageCountExamples.standard.filter(
      (example) => example.pageCount !== 3,
    ) as never;
  return pricing;
}

function shortMatrixFixture() {
  const pricing = clone();
  pricing.providerBreakdown.pageCountExamples.registered =
    pricing.providerBreakdown.pageCountExamples.registered.filter(
      (example) => example.pageCount <= 3,
    ) as never;
  return pricing;
}

function headlineMismatchFixture() {
  const pricing = clone();
  pricing.registered.totalCents = 455;
  return pricing;
}

/** Every amount a surface may state for a delivery type, from the facts. */
function expectedPhrases(facts: PricingFacts, kind: DeliveryKind): string[] {
  const delivery = facts[kind];
  const phrases = [formatChf(delivery.firstPageCents)];
  if (delivery.perPageCents !== null) phrases.push(`+${formatChf(delivery.perPageCents)}`);
  else phrases.push(formatChf(delivery.maxPagesCents));
  return phrases;
}

function allowedAmounts(facts: PricingFacts): Set<string> {
  const amounts = new Set<string>();
  for (const kind of DELIVERY_KINDS) {
    const delivery = facts[kind];
    amounts.add(formatChf(delivery.firstPageCents));
    amounts.add(formatChf(delivery.maxPagesCents));
    if (delivery.perPageCents !== null) amounts.add(formatChf(delivery.perPageCents));
  }
  return amounts;
}

function statedAmounts(text: string): string[] {
  return [...text.matchAll(/CHF\s?\d+\.\d{2}/g)].map((match) => match[0]);
}

function textOf(markup: string) {
  return markup.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
}

const TRUSTED = {
  live: clone(),
  changed: changedFixture(),
  "non-linear": nonLinearFixture(),
};
const UNTRUSTED = {
  stale: staleFixture(),
  "page gap": gapFixture(),
  "short matrix": shortMatrixFixture(),
  "headline/matrix mismatch": headlineMismatchFixture(),
  unavailable: null,
};

describe("derivePricingFacts", () => {
  it("derives the live tariff from the snapshot", () => {
    const facts = derivePricingFacts(clone());
    expect(facts).toMatchObject({
      vatIncluded: true,
      standard: { firstPageCents: 455, perPageCents: 15, maxPages: 5, maxPagesCents: 515 },
      registered: { firstPageCents: 915, perPageCents: 15, maxPages: 5, maxPagesCents: 975 },
    });
  });

  it("states no per-page increment when the matrix is not linear", () => {
    expect(derivePricingFacts(nonLinearFixture())?.registered.perPageCents).toBeNull();
  });

  it.each(Object.entries(UNTRUSTED))("refuses a %s snapshot", (_name, pricing) => {
    expect(derivePricingFacts(pricing)).toBeNull();
  });
});

describe.each(Object.entries(TRUSTED))("%s snapshot", (_name, pricing) => {
  const facts = must(derivePricingFacts(pricing));
  const allowed = allowedAmounts(facts);

  it("is trusted", () => {
    expect(facts).not.toBeNull();
  });

  describe.each([...LANDING_LOCALES])("%s template pages", (locale) => {
    it.each([...LANDING_SLUGS])("%s: price block, FAQ and offers agree", (slug) => {
      const page = must(getLandingPage(locale, slug));
      const kinds = getLandingPriceBlockKinds(slug);
      const block = textOf(
        renderToStaticMarkup(<PriceFactsBlock locale={locale} facts={facts} kinds={kinds} />),
      );

      // Both delivery types, each with its own amounts, most relevant first.
      for (const kind of DELIVERY_KINDS) {
        for (const phrase of expectedPhrases(facts, kind)) expect(block).toContain(phrase);
      }
      const firstKind = must(kinds[0]);
      const otherKind = must(kinds[1]);
      expect(block.indexOf(formatChf(facts[firstKind].firstPageCents))).toBeLessThan(
        block.indexOf(formatChf(facts[otherKind].firstPageCents)),
      );
      for (const amount of statedAmounts(block)) expect(allowed).toContain(amount);

      // Cost FAQs: visible answer and FAQPage JSON-LD carry the same amounts.
      const faqs = resolveLandingFaqs(locale, page.faqs, facts);
      const faqJsonLd = buildFaqJsonLd(faqs);
      page.faqs.forEach((faq, index) => {
        const visible = must(faqs[index]).answer;
        expect(must(faqJsonLd.mainEntity[index]).acceptedAnswer.text).toBe(visible);
        if (faq.priceFacts) {
          for (const kind of faq.priceFacts) {
            for (const phrase of expectedPhrases(facts, kind)) expect(visible).toContain(phrase);
          }
        } else {
          expect(visible).toBe(faq.answer);
        }
        const faqAmounts = new Set(allowed);
        const difference = facts.registered.firstPageCents - facts.standard.firstPageCents;
        if (faq.priceFacts?.length === 1 && faq.priceFacts[0] === "registered" && difference > 0) {
          expect(visible).toContain(formatChf(difference));
          expect(visible.indexOf(formatChf(difference))).toBeGreaterThan(visible.indexOf(formatChf(facts.registered.firstPageCents)));
          faqAmounts.add(formatChf(difference));
        }
        for (const amount of statedAmounts(visible)) expect(faqAmounts).toContain(amount);
      });

      // Service offers: one per delivery type, never starting at another
      // type's price.
      if (isServiceGuideSlug(slug)) {
        const offerKinds = getLandingOfferKinds(slug);
        const schema = buildServiceJsonLd({
          locale,
          title: page.metaTitle,
          description: page.metaDescription,
          pathname: `/vorlagen/${slug}`,
          pricing: facts,
          deliveryKinds: offerKinds,
        });
        expect(schema.offers).toHaveLength(offerKinds.length);
        offerKinds.forEach((kind, index) => {
          const offer = must(must(schema.offers)[index]);
          for (const phrase of expectedPhrases(facts, kind)) {
            expect(offer.description).toContain(phrase);
          }
          expect(offer.price).toBe(centsToDecimal(facts[kind].firstPageCents));
          expect(offer.priceSpecification.minPrice).toBe(
            centsToDecimal(facts[kind].firstPageCents),
          );
          expect(offer.priceSpecification.maxPrice).toBe(
            centsToDecimal(facts[kind].maxPagesCents),
          );
        });
      }
    });
  });

  it("gives the registered-mail guide only a registered offer", () => {
    const schema = buildServiceJsonLd({
      locale: "de-CH",
      title: "t",
      description: "d",
      pricing: facts,
      deliveryKinds: getLandingOfferKinds("einschreiben-online"),
    });
    expect(must(schema.offers).map((offer) => offer.price)).toEqual([
      centsToDecimal(facts.registered.firstPageCents),
    ]);
  });

  it.each([...routing.locales])("%s home/pricing offers state both delivery types", (locale) => {
    const schema = buildServiceJsonLd({ locale, title: "t", description: "d", pricing: facts });
    expect(must(schema.offers).map((offer) => offer.price)).toEqual([
      centsToDecimal(facts.standard.firstPageCents),
      centsToDecimal(facts.registered.firstPageCents),
    ]);
    expect(JSON.stringify(schema)).not.toContain("AggregateOffer");
  });

  it("llms.txt states the same tariff", () => {
    const llms = buildLlmsTxt(facts);
    for (const kind of DELIVERY_KINDS) {
      for (const phrase of expectedPhrases(facts, kind)) expect(llms).toContain(phrase);
      expect(llms).toContain(formatChf(facts[kind].maxPagesCents));
    }
    for (const amount of statedAmounts(llms)) expect(allowed).toContain(amount);
    expect(llms).not.toContain("{{PRICING}}");
  });

  it.each([...routing.locales])(
    "%s pricing page renders the amounts in the server HTML, without placeholders",
    async (locale) => {
      const { QueryClient, QueryClientProvider } = await import("@tanstack/react-query");
      const { NextIntlClientProvider } = await import("next-intl");
      const messages = JSON.parse(
        readFileSync(path.join(repoRoot, "frontend/src/messages", `${locale}.json`), "utf8"),
      ) as Record<string, unknown>;
      const markup = renderToStaticMarkup(
        <QueryClientProvider client={new QueryClient()}>
          <NextIntlClientProvider locale={locale} messages={messages} timeZone="Europe/Zurich">
            <PricingBreakdownSection pricing={pricing} />
          </NextIntlClientProvider>
        </QueryClientProvider>,
      );
      expect(markup).not.toContain("animate-shimmer");
      expect(markup).not.toContain("data-simulator-placeholder");
      const text = textOf(markup);
      expect(text).toContain(pricing.standard.displayPrice);
      expect(text).toContain(pricing.registered.displayPrice);
    },
  );
});

describe.each(Object.entries(UNTRUSTED))("%s snapshot", (_name, pricing) => {
  const facts = derivePricingFacts(pricing);

  it.each([...LANDING_LOCALES])("%s: no surface states an amount", (locale) => {
    for (const slug of LANDING_SLUGS) {
      const page = must(getLandingPage(locale, slug));
      const block = renderToStaticMarkup(
        <PriceFactsBlock
          locale={locale}
          facts={facts}
          kinds={getLandingPriceBlockKinds(slug)}
        />,
      );
      expect(block).toContain('data-price-facts="unavailable"');
      expect(block).not.toMatch(AMOUNT);
      const faqs = resolveLandingFaqs(locale, page.faqs, facts);
      expect(faqs.map((faq) => faq.answer)).toEqual(page.faqs.map((faq) => faq.answer));
    }
    const schema = buildServiceJsonLd({ locale, title: "t", description: "d", pricing: facts });
    expect(schema).not.toHaveProperty("offers");
    expect(buildLlmsTxt(facts)).not.toMatch(AMOUNT);
  });
});

describe("no hardcoded amounts in marketing sources", () => {
  const roots = [
    "frontend/src/messages",
    "frontend/src/lib/landing",
    "frontend/src/lib/llms-txt.ts",
    "frontend/src/lib/pricing-copy.ts",
    "frontend/src/components/marketing",
  ].map((relative) => path.join(repoRoot, relative));

  function files(entry: string): string[] {
    if (statSync(entry).isFile()) return [entry];
    return readdirSync(entry).flatMap((name) => files(path.join(entry, name)));
  }

  it("states amounts only through the pricing facts", () => {
    const offenders = roots
      .flatMap(files)
      .flatMap((file) =>
        readFileSync(file, "utf8")
          .split("\n")
          .map((line, index) => ({ file, line, number: index + 1 }))
          .filter(({ line }) => !/^\s*(\/\/|\*|\/\*)/.test(line) && AMOUNT.test(line)),
      )
      .map(({ file, number }) => `${path.relative(repoRoot, file)}:${number}`);
    expect(offenders).toEqual([]);
  });
});
