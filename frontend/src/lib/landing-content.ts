/**
 * Lead-generation landing pages, keyed by locale.
 *
 * Content lives in per-locale modules (landing/de.ts, fr.ts, it.ts); this
 * barrel exposes the lookup helpers plus the localized UI chrome. Slugs are
 * shared across locales so hreflang alternates map 1:1. en-CH is not part of
 * the initiative.
 */
import { DE_LANDING_PAGES } from "./landing/de";
import { FR_LANDING_PAGES } from "./landing/fr";
import { IT_LANDING_PAGES } from "./landing/it";
import type { LandingPage } from "./landing/types";
import type { LandingLocale } from "./landing-routes";
import { isLandingLocale } from "./landing-ui";

export type { LandingPage, LandingStep, LandingFaq, LandingNote } from "./landing/types";

// Locales and slugs live in the lightweight ./landing-routes registry (shared
// with the edge middleware); re-exported here so existing imports keep working.
export { LANDING_LOCALES, LANDING_SLUGS } from "./landing-routes";
export type { LandingLocale } from "./landing-routes";

// The UI chrome (labels, hub copy) lives in the lightweight ./landing-ui module so
// client navigation can import it without the full guide registry; re-exported
// here so server pages keep a single import.
export { isLandingLocale, LANDING_UI } from "./landing-ui";
export type { LandingUi } from "./landing-ui";

const LANDING_CONTENT: Record<LandingLocale, LandingPage[]> = {
  "de-CH": DE_LANDING_PAGES,
  "fr-CH": FR_LANDING_PAGES,
  "it-CH": IT_LANDING_PAGES,
};

export function getLandingPages(locale: LandingLocale): LandingPage[] {
  return LANDING_CONTENT[locale];
}

export function getLandingPage(locale: string, slug: string): LandingPage | undefined {
  if (!isLandingLocale(locale)) return undefined;
  return LANDING_CONTENT[locale].find((page) => page.slug === slug);
}
