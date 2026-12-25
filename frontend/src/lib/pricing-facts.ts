/**
 * Single derivation of the public per-letter tariff.
 *
 * Every marketing surface that states an amount — the template price block,
 * the pricing FAQ sentence, the Service JSON-LD offers and the generated
 * llms.txt — goes through `derivePricingFacts`, which reads the backend's
 * public pricing snapshot (the stored provider rate matrix). Nothing here
 * hardcodes an amount, and checkout keeps its own live draft-specific quote.
 *
 * The derivation is deliberately strict: when the snapshot is stale, the
 * matrix has gaps, or its first-page example disagrees with the headline tier,
 * it returns null and every surface falls back to "price shown before
 * payment" instead of advertising a number that might be wrong.
 *
 * Pure module (no server-only): imported by server pages, tests and the
 * llms.txt route alike.
 */
import type { PublicPricingResponse } from "@episto/shared";

export const DELIVERY_KINDS = ["standard", "registered"] as const;

/** Product limit: a letter has at most this many pages (locked decision). */
export const LETTER_MAX_PAGES = 5;
export type DeliveryKind = (typeof DELIVERY_KINDS)[number];

export interface DeliveryPriceFacts {
  kind: DeliveryKind;
  /** Postage-inclusive total for a one-page letter. */
  firstPageCents: number;
  /** The letter page limit (LETTER_MAX_PAGES), covered by the matrix. */
  maxPages: number;
  /** Postage-inclusive total at `maxPages`. */
  maxPagesCents: number;
  /**
   * Constant price of each page after the first, or null when the matrix is
   * not linear (then only the first-page price and the range are stated).
   */
  perPageCents: number | null;
}

export interface PricingFacts {
  currency: "CHF";
  vatIncluded: boolean;
  /** Date (YYYY-MM-DD) the provider rate matrix was last synchronised. */
  syncedOn: string;
  standard: DeliveryPriceFacts;
  registered: DeliveryPriceFacts;
}

type Example = PublicPricingResponse["providerBreakdown"]["pageCountExamples"]["standard"][number];

function deriveDelivery(
  kind: DeliveryKind,
  headlineCents: number,
  rawExamples: readonly Example[],
): DeliveryPriceFacts | null {
  const examples = [...rawExamples]
    .filter((example) => example.pageCount <= LETTER_MAX_PAGES)
    .sort((a, b) => a.pageCount - b.pageCount);
  const first = examples[0];
  const last = examples[examples.length - 1];
  // The matrix must cover every page count from 1 to the product limit.
  if (!first || !last || first.pageCount !== 1 || last.pageCount !== LETTER_MAX_PAGES) {
    return null;
  }
  // The headline tier and the one-page matrix example must be the same amount,
  // otherwise two sources disagree and nothing is advertised.
  if (first.totalCents !== headlineCents) return null;
  // The pricing page prints the backend's display strings: they must state the
  // same amounts as the cents they belong to.
  if (examples.some((example) => example.displayPrice !== formatChf(example.totalCents))) {
    return null;
  }

  const increments: number[] = [];
  for (const [index, current] of examples.entries()) {
    const previous = examples[index - 1];
    if (!previous) continue;
    // Gaps or duplicates in the page sequence: refuse rather than guess.
    if (current.pageCount !== previous.pageCount + 1) return null;
    const increment = current.totalCents - previous.totalCents;
    if (increment < 0) return null;
    increments.push(increment);
  }

  const firstIncrement = increments[0];
  const perPageCents =
    firstIncrement !== undefined &&
    firstIncrement > 0 &&
    increments.every((increment) => increment === firstIncrement)
      ? firstIncrement
      : null;

  return {
    kind,
    firstPageCents: first.totalCents,
    maxPages: last.pageCount,
    maxPagesCents: last.totalCents,
    perPageCents,
  };
}

export function derivePricingFacts(
  pricing: PublicPricingResponse | null | undefined,
): PricingFacts | null {
  if (!pricing) return null;
  if (pricing.sync.freshness !== "fresh") return null;
  for (const kind of DELIVERY_KINDS) {
    if (pricing[kind].displayPrice !== formatChf(pricing[kind].totalCents)) return null;
  }

  const examples = pricing.providerBreakdown.pageCountExamples;
  const standard = deriveDelivery("standard", pricing.standard.totalCents, examples.standard);
  const registered = deriveDelivery(
    "registered",
    pricing.registered.totalCents,
    examples.registered,
  );
  if (!standard || !registered) return null;

  return {
    currency: "CHF",
    vatIncluded: !pricing.providerBreakdown.pricesExcludeVat,
    syncedOn: pricing.sync.lastSyncedAt.slice(0, 10),
    standard,
    registered,
  };
}

/**
 * The snapshot itself when it passes every check of `derivePricingFacts`,
 * otherwise null. Every surface that shows the raw snapshot (pricing page,
 * home hero) goes through this, so an untrusted snapshot states no amount
 * anywhere, exactly like the derived facts.
 */
export function trustedPricing(
  pricing: PublicPricingResponse | null | undefined,
): PublicPricingResponse | null {
  return pricing && derivePricingFacts(pricing) ? pricing : null;
}

/** "CHF 4.55" — the same format the backend's displayPrice uses. */
export function formatChf(cents: number): string {
  const whole = Math.floor(cents / 100);
  const fraction = (cents % 100).toString().padStart(2, "0");
  return `CHF ${whole}.${fraction}`;
}

/** "4.55" — schema.org price value. */
export function centsToDecimal(cents: number): string {
  return (cents / 100).toFixed(2);
}
