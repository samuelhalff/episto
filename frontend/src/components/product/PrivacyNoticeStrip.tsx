"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { capturePosthogPageview, posthogNeedsChoice, setPosthogConsent, POSTHOG_ENABLED } from "../../lib/posthog";
import { posthogCopy } from "../../lib/posthog-copy";
import { useLocale } from "next-intl";
import {
  getAnalyticsConsent,
  setAnalyticsConsent,
  subscribeConsent,
} from "../../lib/consent";

interface ConsentCopy {
  body: string;
  policy: string;
  accept: string;
  decline: string;
}

// Self-contained per-locale copy for the consent banner (mirrors the other
// contained widgets). Honestly discloses Google Analytics + offers a choice.
const DE_CONSENT_COPY: ConsentCopy = {
  body: "Wir nutzen Google Analytics, um zu verstehen, wie episto genutzt wird. Mit «Ablehnen» schalten Sie es ab.",
  policy: "Datenschutz",
  accept: "Akzeptieren",
  decline: "Ablehnen",
};

const COPY: Record<string, ConsentCopy> = {
  "de-CH": DE_CONSENT_COPY,
  "fr-CH": {
    body: "Nous utilisons Google Analytics pour comprendre comment episto est utilisé. « Refuser » le désactive.",
    policy: "Confidentialité",
    accept: "Accepter",
    decline: "Refuser",
  },
  "it-CH": {
    body: "Utilizziamo Google Analytics per capire come viene usato episto. Con «Rifiuto» lo disattiva.",
    policy: "Privacy",
    accept: "Accetto",
    decline: "Rifiuto",
  },
  "en-CH": {
    body: "We use Google Analytics to understand how episto is used. “Decline” turns it off.",
    policy: "Privacy",
    accept: "Accept",
    decline: "Decline",
  },
};

export function AnalyticsSettingsButton({ label }: { label: string }) {
  return <button type="button" className="underline underline-offset-2" onClick={() => window.dispatchEvent(new Event("episto:open-analytics-settings"))}>{label}</button>;
}

export function PrivacyNoticeStrip() {
  const locale = useLocale();
  const copy = COPY[locale] ?? DE_CONSENT_COPY;
  const pathname = usePathname();
  const [settingsOpen, setSettingsOpen] = useState(false);
  useEffect(() => { capturePosthogPageview(); }, [pathname]);
  useEffect(() => {
    const open = () => setSettingsOpen(true);
    window.addEventListener("episto:open-analytics-settings", open);
    window.addEventListener("storage", capturePosthogPageview);
    return () => {
      window.removeEventListener("episto:open-analytics-settings", open);
      window.removeEventListener("storage", capturePosthogPageview);
    };
  }, []);
  const choose = (value: "granted" | "denied") => {
    setPosthogConsent(value === "granted");
    setAnalyticsConsent(value);
    capturePosthogPageview();
    setSettingsOpen(false);
  };

  // Visible until the visitor has made an analytics decision.
  const undecided = useSyncExternalStore(
    subscribeConsent,
    () => getAnalyticsConsent() === null || posthogNeedsChoice(getAnalyticsConsent() === "granted"),
    () => false,
  );

  // Publish the bar's height so pages and the editor reserve room for it and
  // nothing stays hidden behind it.
  const measure = useCallback((bar: HTMLDivElement | null) => {
    if (!bar || typeof ResizeObserver === "undefined") return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty("--consent-height", `${bar.offsetHeight}px`);
    });
    observer.observe(bar);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--consent-height");
    };
  }, []);

  if (!undecided && !settingsOpen) return null;

  return (
    <div
      ref={measure}
      data-consent-banner
      className="app-sticky-bar fixed inset-x-0 bottom-0 z-50 px-4 pb-[calc(0.5rem+env(safe-area-inset-bottom,0px))] pt-2"
    >
      <div className="mx-auto flex max-w-5xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
        <p
          className="min-w-0 flex-1 text-xs leading-relaxed"
          style={{ color: "var(--app-muted)" }}
        >
          {copy.body}{" "}{POSTHOG_ENABLED && posthogCopy(locale).banner}{" "}
          <a
            href={`/${locale}/privacy`}
            className="underline underline-offset-2"
            style={{ color: "var(--app-fg)" }}
          >
            {copy.policy}
          </a>
        </p>
        <div className="flex shrink-0 items-center gap-2 *:flex-1 sm:*:flex-none">
          <button
            onClick={() => choose("denied")}
            className="app-choice-pill min-h-11 px-3 text-xs sm:min-h-9 font-medium text-[var(--app-muted)] hover:text-[var(--app-fg)]"
          >
            {copy.decline}
          </button>
          <button
            onClick={() => choose("granted")}
            className="btn-primary min-h-11 px-4 text-xs sm:min-h-9"
          >
            {copy.accept}
          </button>
        </div>
      </div>
    </div>
  );
}
