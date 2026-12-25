/**
 * Tariff wiring for the /vorlagen pages: which delivery type a page is about,
 * and the cost-FAQ answers completed with the derived tariff. The visible FAQ
 * and the FAQPage JSON-LD both read `resolveLandingFaqs`, so they always match.
 */
import type { LandingFaq } from "./landing/types";
import type { LandingLocale } from "./landing-routes";
import { buildFaqPriceSentence, orderDeliveryKinds } from "./pricing-copy";
import {
  formatChf,
  DELIVERY_KINDS,
  type DeliveryKind,
  type PricingFacts,
} from "./pricing-facts";

/** Pages dedicated to one delivery type; every other page sells both. */
const DELIVERY_FOCUS: Partial<Record<string, DeliveryKind>> = {
  "einschreiben-online": "registered",
};

export function getLandingDeliveryFocus(slug: string): DeliveryKind | undefined {
  return DELIVERY_FOCUS[slug];
}

/** Delivery types offered in the page's Service JSON-LD. */
export function getLandingOfferKinds(slug: string): readonly DeliveryKind[] {
  const focus = getLandingDeliveryFocus(slug);
  return focus ? [focus] : DELIVERY_KINDS;
}

/** Delivery types listed in the price block, most relevant first. */
export function getLandingPriceBlockKinds(slug: string): DeliveryKind[] {
  return orderDeliveryKinds(getLandingDeliveryFocus(slug));
}

const registeredDifference: Record<LandingLocale, (price: string) => string> = {
  "de-CH": (amount) =>
    `Bei einer Seite kostet das Einschreiben ${amount} mehr als ein Standardbrief.`,
  "fr-CH": (amount) =>
    `Pour une page, le recommandé coûte ${amount} de plus que la lettre standard.`,
  "it-CH": (amount) =>
    `Per una pagina, la raccomandata costa ${amount} in più della lettera standard.`,
  "en-CH": (amount) =>
    `For one page, registered mail costs ${amount} more than standard mail.`,
};

export function resolveLandingFaqs(
  locale: LandingLocale,
  faqs: readonly LandingFaq[],
  facts: PricingFacts | null,
): Array<{ question: string; answer: string }> {
  return faqs.map(({ question, answer, priceFacts }) => {
    const sentence = priceFacts ? buildFaqPriceSentence(locale, facts, priceFacts) : null;
    if (!sentence || !facts) return { question, answer };
    const difference = facts.registered.firstPageCents - facts.standard.firstPageCents;
    const comparison =
      priceFacts?.length === 1 && priceFacts[0] === "registered" && difference > 0
        ? registeredDifference[locale](formatChf(difference))
        : null;
    return { question, answer: [sentence, comparison, answer].filter(Boolean).join(" ") };
  });
}
