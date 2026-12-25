import { getSiteUrl } from "./marketing-seo";
import type { LandingLocale } from "./landing-routes";
import type { LandingPage } from "./landing/types";
import type { LandingUi } from "./landing-content";

export type LandingBreadcrumb = { name: string; url: string; href: string };

/**
 * One breadcrumb trail for both the visible navigation and the BreadcrumbList
 * JSON-LD, so crawlers and visitors see the same hierarchy.
 */
export function buildLandingBreadcrumbs(
  locale: LandingLocale,
  page: LandingPage,
  ui: LandingUi,
): LandingBreadcrumb[] {
  const site = getSiteUrl();
  return [
    { name: ui.breadcrumbHome, href: "/", url: `${site}/${locale}` },
    { name: ui.breadcrumbHub, href: "/vorlagen", url: `${site}/${locale}/vorlagen` },
    {
      name: page.h1,
      href: `/vorlagen/${page.slug}`,
      url: `${site}/${locale}/vorlagen/${page.slug}`,
    },
  ];
}

