"use client";

import { useEffect } from "react";
import { hasAnalyticsConsent, subscribeConsent } from "../../lib/consent";

const GA_ID = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
const DISABLE_KEY = `ga-disable-${GA_ID}` as const;
const LOAD_DELAY_MS = 5000;
const INTERACTION_EVENTS = ["pointerdown", "keydown", "scroll", "touchstart"] as const;

declare global {
  interface Window {
    dataLayer?: unknown[];
    [key: `ga-disable-${string}`]: boolean | undefined;
  }
}

// A denied Consent Mode update can itself send a cookieless ping. Shut off
// GA locally instead, including commands queued while the script was in flight.
const discard = () => 0;
let previousPush: unknown[]["push"] | undefined;

const GOOGLE_HIT = /google-analytics\.com|googletagmanager\.com|analytics\.google\.com|\/g\/collect/;
let hitGuard = false;

// gtag.js batches events and flushes them about a second later; ga-disable
// does not drop a batch already formed, so a hit captured before « Ablehnen »
// could leave after it (seen on houle.ai, 25.12.2026). While GA is disabled,
// Google hits sent with sendBeacon or fetch are dropped.
function installHitGuard() {
  if (hitGuard) return;
  hitGuard = true;
  const blocked = (input: unknown) => {
    const url =
      typeof input === "string" ? input : input instanceof URL ? input.href : ((input as Request | undefined)?.url ?? "");
    return window[DISABLE_KEY] === true && GOOGLE_HIT.test(url);
  };
  if (typeof navigator.sendBeacon === "function") {
    const beacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = (url, data) => (blocked(url) ? true : beacon(url, data));
  }
  const original = window.fetch.bind(window);
  window.fetch = ((input: RequestInfo | URL, init?: RequestInit) =>
    blocked(input) ? Promise.resolve(new Response(null, { status: 204 })) : original(input, init)) as typeof fetch;
}

function disableAnalytics() {
  installHitGuard();
  window[DISABLE_KEY] = true;
  if (window.gtag) window.gtag = discard;
  const layer = window.dataLayer;
  if (layer && layer.push !== discard) {
    previousPush = layer.push;
    layer.push = discard;
    layer.length = 0;
  }
}

function startAnalytics(nonce?: string) {
  const layer = (window.dataLayer ??= []);
  if (layer.push === discard && previousPush) layer.push = previousPush;
  window[DISABLE_KEY] = false;

  window.gtag = function () {
    if (window[DISABLE_KEY]) return;
    // eslint-disable-next-line prefer-rest-params -- gtag.js expects an Arguments object, not an array.
    layer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  window.gtag("config", GA_ID);

  if (document.getElementById("ga-loader")) return;
  const script = document.createElement("script");
  script.id = "ga-loader";
  script.async = true;
  if (nonce) script.nonce = nonce;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  // A late script can install its own dataLayer.push after revocation.
  script.onload = () => {
    if (!hasAnalyticsConsent()) disableAnalytics();
  };
  document.head.appendChild(script);
}

export function GoogleAnalytics({ nonce }: { nonce?: string | undefined }) {
  useEffect(() => {
    if (!GA_ID) return;

    // GA runs by default (no decision yet) and after « Akzeptieren »; only
    // « Ablehnen » keeps it off (Sam, 25.12.2026). An interaction opens the
    // performance gate, except one on the privacy banner: pressing « Ablehnen »
    // must not load gtag.js before the click stores the refusal.
    let ready = false;
    const syncConsent = () => {
      if (!hasAnalyticsConsent()) {
        disableAnalytics();
      } else if (ready && window[DISABLE_KEY] !== false) {
        startAnalytics(nonce);
      }
    };
    const start = (event?: Event) => {
      const target = event?.target;
      if (target instanceof Element && target.closest("[data-consent-banner]")) return;
      ready = true;
      for (const name of INTERACTION_EVENTS) window.removeEventListener(name, start);
      syncConsent();
    };
    const unsubscribe = subscribeConsent(syncConsent);
    syncConsent();
    const timer = window.setTimeout(start, LOAD_DELAY_MS);
    for (const name of INTERACTION_EVENTS) {
      window.addEventListener(name, start, { passive: true });
    }
    return () => {
      unsubscribe();
      window.clearTimeout(timer);
      for (const name of INTERACTION_EVENTS) window.removeEventListener(name, start);
    };
  }, [nonce]);

  return null;
}
