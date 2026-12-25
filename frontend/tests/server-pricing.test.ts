import { afterEach, describe, expect, it, vi } from "vitest";
import {
  getPricingFacts,
  getPublicPricing,
  getServicePriceBand,
} from "../src/lib/server-pricing";
import liveFixture from "./fixtures/public-pricing-live.json";

function stubResponse(payload: unknown, ok = true) {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok, json: async () => payload }));
}

describe("server pricing snapshot", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });

  it("returns the validated snapshot and the one-page totals derived from it", async () => {
    stubResponse(liveFixture);

    expect(await getPublicPricing()).toEqual(liveFixture);
    expect(await getServicePriceBand()).toEqual({
      lowPrice: "4.55",
      highPrice: "9.15",
      currency: "CHF",
    });
    expect((await getPricingFacts())?.registered).toMatchObject({
      firstPageCents: 915,
      perPageCents: 15,
      maxPages: 5,
      maxPagesCents: 975,
    });
  });

  it("advertises nothing from a stale snapshot", async () => {
    stubResponse({ ...liveFixture, sync: { ...liveFixture.sync, freshness: "stale" } });
    expect(await getServicePriceBand()).toBeNull();
    expect(await getPricingFacts()).toBeNull();
  });

  it("returns null on a non-ok response (never advertises a wrong price)", async () => {
    stubResponse({}, false);
    expect(await getPublicPricing()).toBeNull();
    expect(await getServicePriceBand()).toBeNull();
  });

  it("returns null when the backend is unreachable", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("ECONNREFUSED")));
    expect(await getServicePriceBand()).toBeNull();
  });

  it("returns null on a schema-invalid payload", async () => {
    stubResponse({ nope: true });
    expect(await getPublicPricing()).toBeNull();
  });
});
