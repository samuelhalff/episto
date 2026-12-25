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
  payment: string;
  deliveryLabel: Record<DeliveryKind, string>;
  firstPage: (price: string) => string;
  perPage: (price: string, maxPages: number) => string;
  /** Used when the matrix is not linear: only the range is stated. */
  range: (min: string, max: string, maxPages: number) => string;
  included: (vatIncluded: boolean) => string;
  /** Prefix of the sentence appended to cost FAQs. */
  faqPrefix: string;
}

const COPY: Record<SiteLocale, PricingCopy> = {
  "de-CH": {
    payment: "Nach der Vorschau sehen Sie den Gesamtpreis. Sie bezahlen vor der Übermittlung an ePost.",
    blockTitle: "Preis pro Brief",
    deliveryLabel: { standard: "Standardbrief", registered: "Einschreiben" },
    firstPage: (price) => `${price} für 1 Seite`,
    perPage: (price, maxPages) => `+${price} je weitere Seite, bis ${maxPages} Seiten`,
    range: (min, max, maxPages) => `${min} bis ${max} für 1 bis ${maxPages} Seiten`,
    included: (vat) => (vat ? "Druck, Porto und MWST inbegriffen" : "Druck und Porto inbegriffen"),
    faqPrefix: "Aktueller Preis",
  },
  "fr-CH": {
    payment: "Le total s’affiche après validation de l’aperçu. Vous payez avant la transmission à ePost.",
    blockTitle: "Prix par courrier",
    deliveryLabel: { standard: "Lettre standard", registered: "Recommandé" },
    firstPage: (price) => `${price} pour 1 page`,
    perPage: (price, maxPages) =>
      `+${price} par page supplémentaire, jusqu’à ${maxPages} pages`,
    range: (min, max, maxPages) => `de ${min} à ${max} pour 1 à ${maxPages} pages`,
    included: (vat) =>
      vat ? "impression, affranchissement et TVA compris" : "impression et affranchissement compris",
    faqPrefix: "Prix actuel",
  },
  "it-CH": {
    payment: "Dopo la conferma dell’anteprima vede il totale. Il pagamento precede la trasmissione a ePost.",
    blockTitle: "Prezzo per lettera",
    deliveryLabel: { standard: "Lettera standard", registered: "Raccomandata" },
    firstPage: (price) => `${price} per 1 pagina`,
    perPage: (price, maxPages) =>
      `+${price} per ogni pagina aggiuntiva, fino a ${maxPages} pagine`,
    range: (min, max, maxPages) => `da ${min} a ${max} per 1-${maxPages} pagine`,
    included: (vat) =>
      vat ? "stampa, affrancatura e IVA incluse" : "stampa e affrancatura incluse",
    faqPrefix: "Prezzo attuale",
  },
  "en-CH": {
    payment: "See the total after approving the preview. You pay before submission to ePost.",
    blockTitle: "Price per letter",
    deliveryLabel: { standard: "Standard letter", registered: "Registered letter" },
    firstPage: (price) => `${price} for 1 page`,
    perPage: (price, maxPages) => `+${price} per additional page, up to ${maxPages} pages`,
    range: (min, max, maxPages) => `${min} to ${max} for 1 to ${maxPages} pages`,
    included: (vat) =>
      vat ? "printing, postage and VAT included" : "printing and postage included",
    faqPrefix: "Current price",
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
