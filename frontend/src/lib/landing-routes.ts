/**
 * Lightweight landing-route registry — just the locales and slugs, no page
 * content. This is the single source of truth for which /vorlagen routes exist,
 * imported by both the landing content module and the edge middleware (which
 * must stay lean and cannot pull in the full landing dataset).
 *
 * `landing-routes.test.ts` asserts these lists stay in sync with the actual
 * landing pages, so a page added/removed without updating this file fails CI.
 */
import type { DraftTemplateSlug } from "@episto/shared";

export const LANDING_LOCALES = ["de-CH", "fr-CH", "it-CH", "en-CH"] as const;
export type LandingLocale = (typeof LANDING_LOCALES)[number];

export function isLandingLocale(locale: string): locale is LandingLocale {
  return (LANDING_LOCALES as readonly string[]).includes(locale);
}

export const LANDING_SLUGS = [
  "wohnung-kuendigen",
  "einschreiben-online",
  "krankenkasse-kuendigen",
  "abo-kuendigen",
  "arbeitsvertrag-kuendigen",
  "versicherung-kuendigen",
  "handyabo-kuendigen",
  "fitnessabo-kuendigen",
  "beschwerde-schreiben",
  "mahnung-schreiben",
  "einsprache-erheben",
  "mietzins-senken",
  "brief-an-behoerde",
  "brief-online-versenden",
  "nebenkostenabrechnung-pruefen",
  "rechtsvorschlag-erheben",
  "mietmangel-melden",
  "arbeitszeugnis-korrigieren",
] as const;

/**
 * Service/how-it-works pages that describe episto's registered-mail service
 * rather than a letter the user drafts. They stay as SEO/GEO pages but must NOT
 * appear as drafting templates (hub grid, popular list) or seed a draft.
 */
export const SERVICE_GUIDE_SLUGS = [
  "einschreiben-online",
  "brief-online-versenden",
] as const;

/**
 * Drafting templates whose letter the user must sign and send themselves: a
 * tenant's residential lease termination sent through episto carries a
 * printed signature and is void (OR 266l/266o). Their guide stays, but no CTA
 * opens the episto send flow seeded with them.
 */
export const SELF_SEND_SLUGS = ["wohnung-kuendigen"] as const;

export function isSelfSendSlug(slug: string): boolean {
  return (SELF_SEND_SLUGS as readonly string[]).includes(slug);
}

export type LandingPageType = "draft_template" | "service_guide";

/** Type of a landing slug, or undefined when the slug is not a landing page. */
export function getLandingPageType(slug: string): LandingPageType | undefined {
  if (!(LANDING_SLUGS as readonly string[]).includes(slug)) return undefined;
  return (SERVICE_GUIDE_SLUGS as readonly string[]).includes(slug)
    ? "service_guide"
    : "draft_template";
}

export function isServiceGuideSlug(slug: string): boolean {
  return getLandingPageType(slug) === "service_guide";
}

/**
 * Narrows to the shared `DraftTemplateSlug` union. Sound because
 * `landing-routes.test.ts` asserts the draft-template slugs here and
 * `DRAFT_TEMPLATE_SLUGS` in @episto/shared are the same set.
 */
export function isDraftTemplateSlug(slug: string): slug is DraftTemplateSlug {
  return getLandingPageType(slug) === "draft_template";
}

/**
 * Highest-intent DRAFTING templates surfaced as internal links (homepage band +
 * 404 page). Must be a subset of LANDING_SLUGS and contain no service guides —
 * enforced by landing-routes.test.ts. Never the residential lease guide: a
 * tenant's termination sent through episto (printed signature) is void
 * (OR 266l/266o), so it is not promoted as a common use.
 */
export const POPULAR_LANDING_SLUGS = [
  "krankenkasse-kuendigen",
  "abo-kuendigen",
  "versicherung-kuendigen",
  "beschwerde-schreiben",
  "mahnung-schreiben",
  "einsprache-erheben",
] as const;
