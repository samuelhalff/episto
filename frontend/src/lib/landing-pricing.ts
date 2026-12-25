/**
 * Tariff wiring for the /vorlagen pages: which delivery type a page is about,
 * and the cost-FAQ answers completed with the derived tariff. The visible FAQ
 * and the FAQPage JSON-LD both read `resolveLandingFaqs`, so they always match.
 */
import type { LandingFaq } from "./landing/types";
import type { LandingLocale } from "./landing-routes";
import { buildFaqPriceSentence, orderDeliveryKinds } from "./pricing-copy";
import { DELIVERY_KINDS, type DeliveryKind, type PricingFacts } from "./pricing-facts";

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

export function resolveLandingFaqs(
  locale: LandingLocale,
  faqs: readonly LandingFaq[],
  facts: PricingFacts | null,
): Array<{ question: string; answer: string }> {
  return faqs.map(({ question, answer, priceFacts }) => {
    const sentence = priceFacts ? buildFaqPriceSentence(locale, facts, priceFacts) : null;
    return { question, answer: sentence ? `${answer} ${sentence}` : answer };
  });
}
