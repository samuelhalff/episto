// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { GoogleAnalytics } from "../src/components/analytics/GoogleAnalytics";
import { PrivacyNoticeStrip } from "../src/components/product/PrivacyNoticeStrip";
import { setAnalyticsConsent } from "../src/lib/consent";

vi.hoisted(() => vi.stubEnv("NEXT_PUBLIC_GA_MEASUREMENT_ID", "G-TEST"));
vi.mock("next-intl", () => ({ useLocale: () => "de-CH" }));

const scripts = () =>
  document.querySelectorAll<HTMLScriptElement>('script[src*="googletagmanager.com"]');
const disabled = "ga-disable-G-TEST";

describe("Google Analytics: on by default, off after « Ablehnen »", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    cleanup();
    vi.useRealTimers();
    localStorage.clear();
    scripts().forEach((script) => script.remove());
    delete window.dataLayer;
    delete window.gtag;
    delete window[disabled];
  });

  // First test: the guard wraps sendBeacon/fetch once per module, so the spies
  // must be in place before any other test disables GA.
  it("drops a Google batch flushed after « Ablehnen » (beacon and fetch)", async () => {
    const beacon = vi.fn(() => true);
    const fetchSpy = vi.fn(() => Promise.resolve(new Response(null)));
    Object.defineProperty(navigator, "sendBeacon", { value: beacon, configurable: true, writable: true });
    window.fetch = fetchSpy as unknown as typeof fetch;
    render(<GoogleAnalytics />);
    setAnalyticsConsent("denied");
    expect(navigator.sendBeacon("https://region1.google-analytics.com/g/collect?v=2", "en=web_vitals")).toBe(true);
    await window.fetch("https://www.google-analytics.com/g/collect?v=2");
    await window.fetch("/api/drafts");
    expect(beacon).not.toHaveBeenCalled();
    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy).toHaveBeenCalledWith("/api/drafts", undefined);
  });

  it("never loads on the refusal press, after the timeout or on a later visit", () => {
    const page = render(
      <>
        <PrivacyNoticeStrip />
        <GoogleAnalytics />
      </>,
    );
    const refuse = screen.getByRole("button", { name: "Ablehnen" });
    fireEvent.pointerDown(refuse);
    expect(scripts()).toHaveLength(0);
    fireEvent.click(refuse);
    expect(localStorage.getItem("analytics_consent")).toBe("denied");
    expect(window[disabled]).toBe(true);
    vi.advanceTimersByTime(6000);
    expect(scripts()).toHaveLength(0);
    page.unmount();
    delete window[disabled];

    render(<GoogleAnalytics />);
    fireEvent.scroll(window);
    vi.advanceTimersByTime(6000);
    expect(scripts()).toHaveLength(0);
    expect(window[disabled]).toBe(true);
    expect(window.dataLayer).toBeUndefined();
    expect(window.gtag).toBeUndefined();
  });

  it("cancels a saved grant withdrawn before the deferred load", () => {
    setAnalyticsConsent("granted");
    render(<GoogleAnalytics />);
    setAnalyticsConsent("denied");
    fireEvent.keyDown(window);
    vi.advanceTimersByTime(6000);
    expect(scripts()).toHaveLength(0);
    expect(window[disabled]).toBe(true);
  });

  it("loads by default after the delay (no decision), then configures GA once", () => {
    render(<GoogleAnalytics nonce="example" />);
    expect(scripts()).toHaveLength(0);
    vi.advanceTimersByTime(6000);
    expect(scripts()).toHaveLength(1);
    fireEvent.keyDown(window);
    expect(scripts()).toHaveLength(1);
    expect(scripts()[0]?.nonce).toBe("example");
    expect(scripts()[0]?.src).toBe("https://www.googletagmanager.com/gtag/js?id=G-TEST");
    expect(window.dataLayer?.map((args) => Array.from(args as IArguments))).toEqual([
      ["js", expect.any(Date)],
      [
        "consent",
        "default",
        {
          analytics_storage: "granted",
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
        },
      ],
      ["config", "G-TEST"],
    ]);
  });

  it("defers a saved grant and cuts off both entry points synchronously on withdrawal", () => {
    setAnalyticsConsent("granted");
    render(<GoogleAnalytics />);
    expect(scripts()).toHaveLength(0);
    fireEvent.pointerDown(window);
    expect(scripts()).toHaveLength(1);
    const layer = window.dataLayer as unknown[];
    const send = vi.fn(() => 0);
    layer.push = send;
    const gtag = window.gtag;
    setAnalyticsConsent("denied");
    expect(window[disabled]).toBe(true);
    gtag?.("event", "cached");
    window.gtag?.("event", "direct");
    layer.push({ event: "direct" });
    vi.advanceTimersByTime(6000);
    expect(send).not.toHaveBeenCalled();
    expect(layer).toHaveLength(0);

    setAnalyticsConsent("granted");
    expect(window[disabled]).toBe(false);
    window.gtag?.("event", "resumed");
    expect(send).toHaveBeenLastCalledWith(expect.objectContaining({ 1: "resumed" }));
    expect(scripts()).toHaveLength(1);
  });

  it("discards queued commands and blocks a late tag after « Ablehnen » in another tab", () => {
    setAnalyticsConsent("granted");
    render(<GoogleAnalytics />);
    vi.advanceTimersByTime(5000);
    const layer = window.dataLayer as unknown[];
    expect(layer.length).toBeGreaterThan(0);
    localStorage.setItem("analytics_consent", "denied");
    window.dispatchEvent(new StorageEvent("storage"));
    expect(layer).toHaveLength(0);
    const send = vi.fn(() => 0);
    layer.push = send;
    fireEvent.load(scripts()[0] as HTMLScriptElement);
    layer.push({ event: "after-load" });
    expect(window[disabled]).toBe(true);
    expect(send).not.toHaveBeenCalled();
  });
});
