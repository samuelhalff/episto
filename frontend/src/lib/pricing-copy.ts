/**
 * Localised wording for the tariff facts derived in `pricing-facts.ts`.
 *
 * Every sentence that carries an amount is assembled here from the derived
 * facts, so the template price block, the pricing FAQ sentence (visible and in
 * FAQPage JSON-LD), the Service offers and llms.txt can never state different
 * numbers. No amount is written in this file.
 */
import type { routing } from "../i18n/routing";
import {
  formatChf,
  type DeliveryKind,
  type DeliveryPriceFacts,
  type PricingFacts,
} from "./pricing-facts";

export type SiteLocale = (typeof routing.locales)[number];

interface PricingCopy {
  blockTitle: string;
  deliveryLabel: Record<DeliveryKind, string>;
  firstPage: (price: string) => string;
  perPage: (price: string, maxPages: number) => string;
  /** Used when the matrix is not linear: only the range is stated. */
  range: (min: string, max: string, maxPages: number) => string;
  included: (vatIncluded: boolean) => string;
  /** Prefix of the sentence appended to cost FAQs. */
  faqPrefix: string;
  unavailable: string;
  offerDescription: (maxPages: number) => string;
}

const COPY: Record<SiteLocale, PricingCopy> = {
  "de-CH": {
    blockTitle: "Preis pro Brief, Porto inbegriffen",
    deliveryLabel: { standard: "Standardbrief", registered: "Einschreiben" },
    firstPage: (price) => `${price} für 1 Seite`,
    perPage: (price, maxPages) => `+${price} je weitere Seite, bis ${maxPages} Seiten`,
    range: (min, max, maxPages) => `${min} bis ${max} für 1 bis ${maxPages} Seiten`,
    included: (vat) => (vat ? "Druck, Porto und MWST inbegriffen" : "Druck und Porto inbegriffen"),
    faqPrefix: "Aktueller Preis",
    unavailable: "Den genauen Preis sehen Sie vor der Zahlung.",
    offerDescription: (maxPages) => `Briefe mit 1 bis ${maxPages} Seiten, Druck und Porto inbegriffen`,
  },
  "fr-CH": {
    blockTitle: "Prix par courrier, affranchissement compris",
    deliveryLabel: { standard: "Lettre standard", registered: "Recommandé" },
    firstPage: (price) => `${price} pour 1 page`,
    perPage: (price, maxPages) =>
      `+${price} par page supplémentaire, jusqu’à ${maxPages} pages`,
    range: (min, max, maxPages) => `de ${min} à ${max} pour 1 à ${maxPages} pages`,
    included: (vat) =>
      vat ? "impression, affranchissement et TVA compris" : "impression et affranchissement compris",
    faqPrefix: "Prix actuel",
    unavailable: "Vous voyez le prix exact avant de payer.",
    offerDescription: (maxPages) =>
      `Courriers de 1 à ${maxPages} pages, impression et affranchissement compris`,
  },
  "it-CH": {
    blockTitle: "Prezzo per lettera, affrancatura inclusa",
    deliveryLabel: { standard: "Lettera standard", registered: "Raccomandata" },
    firstPage: (price) => `${price} per 1 pagina`,
    perPage: (price, maxPages) =>
      `+${price} per ogni pagina aggiuntiva, fino a ${maxPages} pagine`,
    range: (min, max, maxPages) => `da ${min} a ${max} per 1-${maxPages} pagine`,
    included: (vat) =>
      vat ? "stampa, affrancatura e IVA incluse" : "stampa e affrancatura incluse",
    faqPrefix: "Prezzo attuale",
    unavailable: "Il prezzo esatto è visibile prima del pagamento.",
    offerDescription: (maxPages) =>
      `Lettere da 1 a ${maxPages} pagine, stampa e affrancatura incluse`,
  },
  "en-CH": {
    blockTitle: "Price per letter, postage included",
    deliveryLabel: { standard: "Standard letter", registered: "Registered letter" },
    firstPage: (price) => `${price} for 1 page`,
    perPage: (price, maxPages) => `+${price} per additional page, up to ${maxPages} pages`,
    range: (min, max, maxPages) => `${min} to ${max} for 1 to ${maxPages} pages`,
    included: (vat) =>
      vat ? "printing, postage and VAT included" : "printing and postage included",
    faqPrefix: "Current price",
    unavailable: "You see the exact price before you pay.",
    offerDescription: (maxPages) =>
      `Letters of 1 to ${maxPages} pages, printing and postage included`,
  },
};

export function getPricingCopy(locale: SiteLocale): PricingCopy {
  return COPY[locale];
}

/** "CHF 9.15 für 1 Seite, +CHF 0.15 je weitere Seite, bis 5 Seiten" */
export function describeDeliveryPrice(locale: SiteLocale, facts: DeliveryPriceFacts): string {
  const copy = COPY[locale];
  if (facts.perPageCents === null) {
    return copy.range(formatChf(facts.firstPageCents), formatChf(facts.maxPagesCents), facts.maxPages);
  }
  return `${copy.firstPage(formatChf(facts.firstPageCents))}, ${copy.perPage(
    formatChf(facts.perPageCents),
    facts.maxPages,
  )}`;
}

/** Delivery kinds to state on a page, most relevant first. */
export function orderDeliveryKinds(focus: DeliveryKind | undefined): DeliveryKind[] {
  return focus === "registered" ? ["registered", "standard"] : ["standard", "registered"];
}

/**
 * Sentence appended to a cost FAQ answer, identical in the visible answer and
 * the FAQPage JSON-LD. Null when no trustworthy tariff is available (the
 * answer already says the exact price is shown before payment).
 */
export function buildFaqPriceSentence(
  locale: SiteLocale,
  facts: PricingFacts | null,
  kinds: readonly DeliveryKind[],
): string | null {
  if (!facts || kinds.length === 0) return null;
  const copy = COPY[locale];
  const parts = kinds.map(
    (kind) => `${copy.deliveryLabel[kind]}: ${describeDeliveryPrice(locale, facts[kind])}`,
  );
  return `${copy.faqPrefix} – ${parts.join("; ")} (${copy.included(facts.vatIncluded)}).`;
}
