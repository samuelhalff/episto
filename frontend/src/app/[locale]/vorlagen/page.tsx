import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/marketing/JsonLd";
import { MarketingLayout } from "@/components/marketing/MarketingLayout";
import { FinalCTABand } from "@/components/marketing/FinalCTABand";
import { MarketingSection } from "@/components/marketing/primitives";
import { MarketingBody, MarketingHeading } from "@/components/marketing/typography";
import {
  buildBreadcrumbJsonLd,
  buildMarketingMetadata,
  getSiteUrl,
} from "@/lib/marketing-seo";
import {
  getLandingPages,
  dispatchNotice,
  isLandingLocale,
  LANDING_LOCALES,
  LANDING_UI,
} from "@/lib/landing-content";
import { isSelfSendSlug, isServiceGuideSlug } from "@/lib/landing-routes";
import { getPricingFacts } from "@/lib/server-pricing";
import { DELIVERY_KINDS } from "@/lib/pricing-facts";
import { PriceFactsBlock } from "@/components/marketing/PriceFactsBlock";
import { getDraftingHref } from "@/lib/drafting-url";

// The hub only exists for landing locales; other locales get a genuine 404 from
// the middleware guard in proxy.ts (see the [slug] route note). Defense-in-depth.
export const dynamicParams = false;

const GUIDES_ANCHOR = "versand";
const HUB_SHORTCUT_CLASS =
  "app-list-item inline-flex min-h-11 items-center rounded-full px-4 text-sm font-medium text-[var(--app-muted-strong)] transition-colors hover:text-[var(--app-fg)]";

/** Stable ASCII anchor for a category label ("Kündigung" -> "kundigung"). */
function getCategoryAnchor(category: string): string {
  return category
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function generateStaticParams() {
  return LANDING_LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  if (!isLandingLocale(locale)) return {};
  const ui = LANDING_UI[locale];

  return buildMarketingMetadata({
    locale,
    pathname: "/vorlagen",
    title: ui.hubMetaTitle,
    description: ui.hubMetaDescription,
    hreflangLocales: [...LANDING_LOCALES],
  });
}

export default async function VorlagenHubPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  if (!isLandingLocale(locale)) notFound();

  const ui = LANDING_UI[locale];
  const pages = getLandingPages(locale);
  const site = getSiteUrl();
  // Drafting templates and service/how-it-works guides are different things —
  // keep the hub's card grid to real templates; guides get their own section.
  const templatePages = pages.filter((page) => !isServiceGuideSlug(page.slug));
  const serviceGuides = pages.filter((page) => isServiceGuideSlug(page.slug));
  const categories = [...new Set(templatePages.map((page) => page.category))];
  const draftHref = getDraftingHref();
  const pricing = await getPricingFacts();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: ui.breadcrumbHome, url: `${site}/${locale}` },
          { name: ui.breadcrumbHub, url: `${site}/${locale}/vorlagen` },
        ])}
      />
      <MarketingLayout>
        <MarketingSection spacing="tight">
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-14">
            <div className="max-w-3xl">
              <p className="section-label">{ui.hubEyebrow}</p>
              <MarketingHeading
                as="h1"
                tone="hero"
                className="mt-4 text-3xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-4xl md:text-5xl"
              >
                {ui.hubTitle}
              </MarketingHeading>
              <MarketingBody
                tone="hero"
                className="mt-5 text-base leading-7 md:text-lg md:leading-8"
              >
                {ui.hubIntro}
              </MarketingBody>
            </div>
            <div className="hairline border-t pt-4">
              <PriceFactsBlock locale={locale} facts={pricing} kinds={DELIVERY_KINDS} />
              <MarketingBody tone="strong" className="mt-3 text-sm font-medium leading-6">
                {dispatchNotice[locale]}
              </MarketingBody>
              <Link href={draftHref} className="btn-primary mt-4 w-full sm:w-auto">
                {ui.ctaLabel}
              </Link>
            </div>
          </div>

          {/* Shortcuts: every topic and the dispatch guides, one tap away. */}
          <nav aria-label={ui.hubJumpLabel} className="mt-6">
            <ul className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <li key={category}>
                  <a
                    href={`#${getCategoryAnchor(category)}`}
                    className={HUB_SHORTCUT_CLASS}
                  >
                    {category}
                  </a>
                </li>
              ))}
              {serviceGuides.length > 0 ? (
                <li>
                  <a href={`#${GUIDES_ANCHOR}`} className={HUB_SHORTCUT_CLASS}>
                    {ui.hubGuidesTitle}
                  </a>
                </li>
              ) : null}
            </ul>
          </nav>
        </MarketingSection>

        <MarketingSection contentClassName="max-w-6xl" spacing="tight" trimTop>
          {/* Topics flow in balanced columns (no half-empty card rows), each a
              compact list: the guide title and what it covers. */}
          <div className="gap-x-14 md:columns-2">
            {categories.map((category) => {
              const items = templatePages.filter((page) => page.category === category);

              return (
                <section
                  key={category}
                  id={getCategoryAnchor(category)}
                  aria-labelledby={`${getCategoryAnchor(category)}-title`}
                  className="mb-7 sm:mb-12 scroll-mt-24 break-inside-avoid"
                >
                  <MarketingHeading
                    as="h2"
                    id={`${getCategoryAnchor(category)}-title`}
                    className="text-xl font-semibold tracking-[-0.03em] sm:text-2xl"
                  >
                    {category}
                  </MarketingHeading>
                  <ul className="mt-4">
                    {items.map((page) => (
                      <li key={page.slug}>
                        <Link
                          href={`/vorlagen/${page.slug}`}
                          className="hairline group -mx-3 flex items-start gap-3 rounded-xl border-t px-3 py-4 transition-colors first:border-t-0 hover:bg-[var(--app-surface-muted)]"
                        >
                          <div className="min-w-0 flex-1">
                            <MarketingHeading
                              as="h3"
                              className="text-base font-semibold tracking-[-0.01em] group-hover:underline"
                            >
                              {page.h1}
                            </MarketingHeading>
                            <MarketingBody
                              tone="muted"
                              className={
                                isSelfSendSlug(page.slug)
                                  ? "mt-1 text-sm leading-6"
                                  : "mt-1 hidden text-sm leading-6 sm:block"
                              }
                            >
                              {page.metaDescription}
                            </MarketingBody>
                          </div>
                          <ArrowRight
                            aria-hidden="true"
                            className="mt-1 h-4 w-4 shrink-0 text-[var(--app-muted-strong)] transition-transform group-hover:translate-x-0.5"
                          />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>

          {serviceGuides.length > 0 ? (
            <div id={GUIDES_ANCHOR} className="mt-4 scroll-mt-24">
              <MarketingHeading
                as="h2"
                className="text-xl font-semibold tracking-[-0.03em] sm:text-2xl"
              >
                {ui.hubGuidesTitle}
              </MarketingHeading>
              <ul className="mt-6 grid gap-x-14 md:grid-cols-2">
                {serviceGuides.map((page) => (
                  <li key={page.slug}>
                    <Link
                      href={`/vorlagen/${page.slug}`}
                      className="hairline group -mx-4 block border-t px-4 py-5 transition-colors hover:bg-[var(--app-surface-muted)]"
                    >
                      <MarketingHeading
                        as="h3"
                        className="text-base font-semibold tracking-[-0.01em] group-hover:underline"
                      >
                        {page.h1}
                      </MarketingHeading>
                      <MarketingBody
                        tone="muted"
                        className="mt-1.5 hidden max-w-2xl text-sm leading-6 sm:block"
                      >
                        {page.metaDescription}
                      </MarketingBody>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </MarketingSection>

        <MarketingSection>
          <FinalCTABand
            title={ui.ctaBandTitle}
            body={ui.ctaBandBody}
            primaryAction={{ href: draftHref, label: ui.ctaLabel }}
          />
        </MarketingSection>
      </MarketingLayout>
    </>
  );
}
