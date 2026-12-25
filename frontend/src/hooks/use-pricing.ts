import { useQuery } from "@tanstack/react-query";
import {
  PublicPricingResponseSchema,
  queryKeys,
  type PublicPricingResponse,
} from "@episto/shared";
import { apiFetch } from "../lib/api";
import { trustedPricing } from "../lib/pricing-facts";

/**
 * Fetch canonical pricing from the backend.
 *
 * The frontend never hardcodes prices. Marketing pages receive matrix-backed
 * public reference pricing from the same stored provider snapshot used by the
 * app, while checkout still relies on the live draft-specific provider quote.
 *
 * The query stays warm for 5 minutes because pricing is served from stored
 * synced data rather than recalculated from the provider on every page view.
 */
export function usePricing() {
  // The same trust checks as every marketing surface (derivePricingFacts): a
  // stale, incomplete or inconsistent snapshot becomes `null`, so the draft
  // flow shows its "price unavailable" state instead of a possibly wrong
  // amount. Checkout keeps its own live draft-specific quote.
  return useQuery<PublicPricingResponse | null>({
    queryKey: queryKeys.pricing(),
    queryFn: async () => {
      const response = await apiFetch<PublicPricingResponse>("/v1/pricing");
      return trustedPricing(PublicPricingResponseSchema.parse(response));
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

export { formatCentsAsCHF } from "../lib/format-chf";
