import "server-only";
import { cache } from "react";
import { PublicPricingResponseSchema, type PublicPricingResponse } from "@episto/shared";
import {
  centsToDecimal,
  derivePricingFacts,
  trustedPricing,
  type PricingFacts,
} from "./pricing-facts";

export interface ServicePriceBand {
  /** Real total a customer pays for a one-page standard letter (postage + service). */
  lowPrice: string;
  /** Real total for a one-page registered letter. */
  highPrice: string;
  currency: string;
}

/**
 * Read the backend's cached public pricing snapshot (the stored ePost rate
 * matrix, the same source the pricing page and the app use) — it never calls
 * ePost per request. Best-effort: on any failure it returns null and callers
 * fall back to "price shown before payment", so a wrong number is never
 * advertised and SSR is never blocked. Memoised per request.
 */
export const getPublicPricing = cache(async (): Promise<PublicPricingResponse | null> => {
  const base = process.env.API_URL ?? "http://localhost:4000";
  try {
    const response = await fetch(`${base}/api/v1/pricing`, {
      // Cache alongside the multi-day rate matrix; refresh hourly at most.
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(2000),
    });
    if (!response.ok) return null;

    const parsed = PublicPricingResponseSchema.safeParse(await response.json());
    return parsed.success ? parsed.data : null;
  } catch {
    return null;
  }
});

/**
 * The snapshot for surfaces that render it directly (pricing page, home), or
 * null when it fails the trust checks of derivePricingFacts.
 */
export async function getTrustedPublicPricing(): Promise<PublicPricingResponse | null> {
  return trustedPricing(await getPublicPricing());
}

/** Validated tariff facts for every marketing surface (see pricing-facts.ts). */
export async function getPricingFacts(): Promise<PricingFacts | null> {
  return derivePricingFacts(await getPublicPricing());
}

/** One-page standard and registered totals, derived from the same facts. */
export async function getServicePriceBand(): Promise<ServicePriceBand | null> {
  const facts = await getPricingFacts();
  if (!facts) return null;
  return {
    lowPrice: centsToDecimal(facts.standard.firstPageCents),
    highPrice: centsToDecimal(facts.registered.firstPageCents),
    currency: facts.currency,
  };
}
