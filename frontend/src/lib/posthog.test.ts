import { test } from "vitest";
import assert from "node:assert/strict";

test("PostHog is opt-in, public-route-only, payload-limited and revocable", async () => {
  const priorKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const priorHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;
  const globals = new Map<string, PropertyDescriptor | undefined>();
  const stub = (key: string, value: unknown) => {
    globals.set(key, Object.getOwnPropertyDescriptor(globalThis, key));
    Object.defineProperty(globalThis, key, { configurable: true, writable: true, value });
  };
  const makeStorage = () => {
    const data = new Map<string, string>();
    return { getItem: (key: string) => data.get(key) ?? null, setItem: (key: string, value: string) => data.set(key, value), removeItem: (key: string) => data.delete(key) };
  };
  const localStorage = makeStorage();
  const sessionStorage = makeStorage();
  const location = { protocol: "https:", hostname: "episto.ch", origin: "https://episto.ch", pathname: "/fr-CH/pricing", search: "?email=private@example.invalid" };
  const payloads: { url: string; body: Record<string, unknown> }[] = [];
  try {
    process.env.NEXT_PUBLIC_POSTHOG_KEY = "phc_unittest";
    process.env.NEXT_PUBLIC_POSTHOG_HOST = "https://eu.i.posthog.com";
    stub("window", { localStorage, sessionStorage, location });
    stub("localStorage", localStorage);
    stub("document", { cookie: "analytics_consent=granted", referrer: "https://www.google.ch/search?q=private" });
    stub("navigator", { cookieEnabled: true, webdriver: false });
    stub("fetch", (url: string, options: RequestInit) => {
      payloads.push({ url, body: JSON.parse(String(options.body)) });
      assert.equal(options.credentials, "omit");
      assert.equal(options.referrerPolicy, "no-referrer");
      return Promise.resolve({});
    });
    const ph = await import("./posthog");
    assert.equal(ph.POSTHOG_ENABLED, true);
    assert.equal(ph.publicPosthogPath("/fr-CH/vorlagen/anything"), "/fr-CH/vorlagen/[page]/");
    assert.equal(ph.publicPosthogPath("/fr-CH/draft/secret"), null);
    assert.equal(ph.publicPosthogPath("/fr/agent/secret"), null);
    localStorage.setItem("analytics_consent", "granted");
    assert.equal(ph.posthogNeedsChoice(true), true);
    ph.capturePosthogPageview();
    assert.equal(payloads.length, 0);
    ph.setPosthogConsent(true);
    ph.capturePosthogPageview();
    ph.capturePosthogPageview();
    ph.capturePosthog("draft_entry_started");
    ph.capturePosthog("unapproved_event");
    assert.equal(payloads.length, 2);
    assert.equal(payloads[0]?.url, "https://eu.i.posthog.com/capture/");
    assert.equal(payloads[0]?.body.event, "$pageview");
    assert.equal(payloads[1]?.body.event, "draft_entry_started");
    const serialized = JSON.stringify(payloads);
    assert.ok(!serialized.includes("private"));
    assert.ok(!serialized.includes("example.invalid"));
    assert.ok(!serialized.includes("secret"));
    const props = payloads[0]?.body.properties as Record<string, unknown>;
    assert.equal(props.$process_person_profile, false);
    assert.equal(props.$geoip_disable, true);
    assert.match(String(props.$session_id), /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
    location.pathname = "/fr-CH/draft/secret";
    ph.capturePosthogPageview();
    ph.capturePosthog("draft_entry_started");
    assert.equal(payloads.length, 2);
    location.pathname = "/fr-CH/pricing";
    ph.setPosthogConsent(false);
    ph.capturePosthogPageview();
    assert.equal(payloads.length, 2);
    assert.equal(sessionStorage.getItem("posthog-session-v1"), null);
  } finally {
    for (const [key, descriptor] of globals) {
      if (descriptor) Object.defineProperty(globalThis, key, descriptor);
      else Reflect.deleteProperty(globalThis, key);
    }
    if (priorKey === undefined) delete process.env.NEXT_PUBLIC_POSTHOG_KEY; else process.env.NEXT_PUBLIC_POSTHOG_KEY = priorKey;
    if (priorHost === undefined) delete process.env.NEXT_PUBLIC_POSTHOG_HOST; else process.env.NEXT_PUBLIC_POSTHOG_HOST = priorHost;
  }
});
