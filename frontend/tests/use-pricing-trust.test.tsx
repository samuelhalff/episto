// @vitest-environment jsdom
import * as React from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { PublicPricingResponse } from "@episto/shared";

import liveFixture from "./fixtures/public-pricing-live.json";
import { usePricing } from "../src/hooks/use-pricing";

/**
 * The draft flow (LogisticsStep, DeliverySelector) reads pricing through
 * usePricing. It must apply the same trust checks as the marketing pages: an
 * untrusted snapshot yields no data, so the flow shows "price unavailable".
 */

function clone(): PublicPricingResponse {
  return JSON.parse(JSON.stringify(liveFixture)) as PublicPricingResponse;
}

const UNTRUSTED: Record<string, PublicPricingResponse> = {
  stale: (() => {
    const pricing = clone();
    pricing.sync.freshness = "stale";
    return pricing;
  })(),
  "headline/matrix mismatch": (() => {
    const pricing = clone();
    pricing.standard.totalCents = 699;
    pricing.standard.displayPrice = "CHF 6.99";
    return pricing;
  })(),
};

function renderPricing(body: unknown) {
  vi.stubGlobal(
    "fetch",
    vi.fn().mockImplementation(
      async () =>
        new Response(JSON.stringify(body), {
          status: 200,
          headers: { "content-type": "application/json" },
        }),
    ),
  );
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return renderHook(() => usePricing(), {
    wrapper: ({ children }: { children: React.ReactNode }) => (
      <QueryClientProvider client={client}>{children}</QueryClientProvider>
    ),
  });
}

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("usePricing trust checks", () => {
  it("returns a trusted snapshot", async () => {
    const { result } = renderPricing(clone());
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.standard.displayPrice).toBe("CHF 4.55");
  });

  it.each(Object.entries(UNTRUSTED))("returns no data for a %s snapshot", async (_name, body) => {
    const { result } = renderPricing(body);
    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toBeNull();
  });
});
