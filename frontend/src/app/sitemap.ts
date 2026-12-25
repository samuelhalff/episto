import type { MetadataRoute } from "next";
import { routing } from "../i18n/routing";
import { LANDING_LOCALES, LANDING_SLUGS } from "../lib/landing-content";
import { getSiteUrl } from "../lib/marketing-seo";

const LOCALES = routing.locales;

const STATIC_ROUTES = [
  "",
  "/pricing",
  "/help",
  "/privacy",
  "/terms",
  "/imprint",
  "/signature-requirements",
] as const;

// No `lastModified`: the site keeps no per-page revision record, and one shared
// date on every URL is an unverifiable freshness claim (and `new Date()` would
// advertise every URL as "just changed" on every crawl). Add a date here only
// from a genuine per-page revision source; crawler-consistency.test.ts fails
// on any shared or build-time date.

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const entries: MetadataRoute.Sitemap = [];

  for (const route of STATIC_ROUTES) {
    for (const locale of LOCALES) {
      entries.push({
        url: `${baseUrl}/${locale}${route}`,
        changeFrequency: route === "" ? "weekly" : "monthly",
        priority: route === "" ? 1.0 : 0.7,
      });
    }
  }

  // Landing-page hub + individual lead-gen pages (de/fr/it-CH).
  for (const landingLocale of LANDING_LOCALES) {
    entries.push({
      url: `${baseUrl}/${landingLocale}/vorlagen`,
      changeFrequency: "weekly",
      priority: 0.8,
    });
    for (const slug of LANDING_SLUGS) {
      entries.push({
        url: `${baseUrl}/${landingLocale}/vorlagen/${slug}`,
        changeFrequency: "monthly",
        priority: 0.8,
      });
    }
  }

  return entries;
}
