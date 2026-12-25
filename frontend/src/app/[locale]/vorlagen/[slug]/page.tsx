import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/marketing/JsonLd";
import { MarketingLayout } from "@/components/marketing/MarketingLayout";
import { FinalCTABand } from "@/components/marketing/FinalCTABand";
import { LetterJourney } from "@/components/marketing/LetterJourney";
import { MarketingSection } from "@/components/marketing/primitives";
import {
  MarketingBody,
  MarketingHeading,
  MarketingMeta,
} from "@/components/marketing/typography";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildHowToJsonLd,
  buildMarketingMetadata,
  buildServiceJsonLd,
} from "@/lib/marketing-seo";
import { getPricingFacts } from "@/lib/server-pricing";
import { PriceFactsBlock } from "@/components/marketing/PriceFactsBlock";
import {
  getLandingOfferKinds,
  getLandingPriceBlockKinds,
  resolveLandingFaqs,
} from "@/lib/landing-pricing";
import type { PricingFacts } from "@/lib/pricing-facts";
import {
  buildLandingBreadcrumbs,
  type LandingBreadcrumb,
} from "@/lib/landing-breadcrumbs";
import {
  getLandingPage,
  dispatchNotice,
  guideAction,
  isLandingLocale,
  LANDING_LOCALES,
  LANDING_SLUGS,
  LANDING_UI,
  type LandingLocale,
  type LandingPage,
  type LandingUi,
} from "@/lib/landing-content";
import { isSelfSendSlug, isServiceGuideSlug } from "@/lib/landing-routes";
import {
  formatCheckedOn,
  getGuideLegalSources,
  getProcedureExample,
  GUIDE_REFERENCE_UI,
  LEGAL_SOURCES_CHECKED_ON,
  mentionsSignature,
} from "@/lib/landing/legal-sources";
import { getLetterSample } from "@/lib/landing/samples";
import { getDraftingHref } from "@/lib/drafting-url";
import { LandingFaq, LandingRelated } from "./landing-sections";

/** Where self-send guides point instead of the send flow. */
function signatureHref(slug: string) {
  return `/signature-requirements?guide=${encodeURIComponent(slug)}`;
}

// Only the pre-generated locale/slug pairs are valid pages. Unknown slugs get a
// genuine 404 from the middleware guard in proxy.ts (which rewrites them before
// this route renders, since next-intl's dynamic rendering makes an in-page
// notFound() return HTTP 200). This flag stays as defense-in-depth / intent.
export const dynamicParams = false;

export function generateStaticParams() {
  return LANDING_LOCALES.flatMap((locale) =>
    LANDING_SLUGS.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const page = getLandingPage(locale, slug);
  if (!page || !isLandingLocale(locale)) {
    return {};
  }

  return buildMarketingMetadata({
    locale,
    pathname: `/vorlagen/${slug}`,
    title: `${page.metaTitle} | episto`,
    description: page.metaDescription,
    hreflangLocales: [...LANDING_LOCALES],
  });
}

export default async function LandingPageRoute({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const page = getLandingPage(locale, slug);
  if (!page || !isLandingLocale(locale)) {
    notFound();
  }

  const ui = LANDING_UI[locale];
  // Drafting templates carry their slug into the draft so it starts seeded with
  // the topic; service guides just open a blank draft (nothing to seed).
  const isServiceGuide = isServiceGuideSlug(slug);
  const draftHref = getDraftingHref(slug);
  // Self-send guides (residential lease): the letter must be signed by the
  // user, so the page leads to how to sign validly, shows no send price and
  // no episto dispatch journey.
  const selfSend = isSelfSendSlug(slug);
  // One tariff snapshot feeds the visible price block, the cost-FAQ answers
  // (visible and FAQPage JSON-LD) and the Service offers.
  const pricing = await getPricingFacts();
  const faqs = resolveLandingFaqs(locale, page.faqs, pricing);
  const breadcrumbs = buildLandingBreadcrumbs(locale, page, ui);
  // Service schema (with delivery-specific offers) belongs only on the service
  // guides, which describe the actual paid sending service. Drafting templates
  // are editorial content and get Article schema instead, so we never
  // advertise a priced product on a how-to page.
  const primarySchema = isServiceGuide
    ? buildServiceJsonLd({
        locale,
        title: page.metaTitle,
        description: page.metaDescription,
        pathname: `/vorlagen/${slug}`,
        pricing,
        deliveryKinds: getLandingOfferKinds(slug),
      })
    : buildArticleJsonLd({
        locale,
        headline: page.h1,
        description: page.metaDescription,
        pathname: `/vorlagen/${slug}`,
      });

  return (
    <>
      <JsonLd
        data={[
          primarySchema,
          buildHowToJsonLd({
            name: page.h1,
            description: page.quickAnswer,
            steps: page.steps,
          }),
          buildFaqJsonLd(faqs),
          buildBreadcrumbJsonLd(breadcrumbs),
        ]}
      />
      <MarketingLayout>
        <LandingHero
          page={page}
          ui={ui}
          locale={locale}
          pricing={pricing}
          breadcrumbs={breadcrumbs}
        />
        <LandingSteps page={page} ui={ui} />
        <LandingChecklistAndNotes page={page} ui={ui} locale={locale} />
        <LandingFaq faqs={faqs} ui={ui} />
        {selfSend ? null : <LetterJourney muted />}
        <LandingRelated page={page} ui={ui} locale={locale} />
        <MarketingSection spacing="tight" trimTop>
          <MarketingMeta className="max-w-3xl text-xs leading-5">
            {ui.disclaimer}
          </MarketingMeta>
        </MarketingSection>
        <MarketingSection spacing="tight" trimTop>
          {selfSend ? (
            <FinalCTABand
              title={ui.selfSendBandTitle}
              body={ui.selfSendBandBody}
              primaryAction={{ href: signatureHref(slug), label: ui.selfSendCtaLabel }}
            />
          ) : (
            <FinalCTABand
              title={page.metaTitle}
              body={ui.ctaBandBody}
              primaryAction={{
                href: draftHref,
                label: guideAction(locale, page.slug) ?? ui.ctaLabel,
              }}
            />
          )}
        </MarketingSection>
      </MarketingLayout>
    </>
  );
}

function LandingHero({
  page,
  ui,
  locale,
  pricing,
  breadcrumbs,
}: {
  page: LandingPage;
  ui: LandingUi;
  locale: LandingLocale;
  pricing: PricingFacts | null;
  breadcrumbs: LandingBreadcrumb[];
}) {
  const draftHref = getDraftingHref(page.slug);
  const selfSend = isSelfSendSlug(page.slug);
  const references = GUIDE_REFERENCE_UI[locale];
  const needsSignatureCheck =
    page.slug === "einsprache-erheben" ||
    page.checklist.some((item) => mentionsSignature(locale, item));
  return (
    <MarketingSection spacing="tight">
      <nav aria-label={ui.breadcrumbLabel}>
        <MarketingMeta as="ol" className="flex flex-wrap items-center gap-2 text-sm">
          {breadcrumbs.map((crumb, index) => {
            const isCurrent = index === breadcrumbs.length - 1;
            return (
              <li
                key={crumb.url}
                className={
                  isCurrent
                    ? "hidden items-center gap-2 sm:flex"
                    : "flex items-center gap-2"
                }
              >
                {index > 0 ? <span aria-hidden="true">/</span> : null}
                {isCurrent ? (
                  <span aria-current="page" className="text-[var(--app-fg)]">
                    {crumb.name}
                  </span>
                ) : (
                  <Link href={crumb.href} className="hover:underline">
                    {crumb.name}
                  </Link>
                )}
              </li>
            );
          })}
        </MarketingMeta>
      </nav>

      <div className="mt-3 grid items-start gap-3 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-x-14">
        <div className="min-w-0">
          <p className="section-label">{page.category}</p>
          <MarketingHeading
            as="h1"
            tone="hero"
            className="mt-3 text-balance break-words text-3xl font-semibold leading-[1.1] tracking-[-0.04em] sm:text-4xl md:text-5xl"
          >
            {page.h1}
          </MarketingHeading>
          <MarketingBody className="mt-3 max-w-prose text-base leading-6 sm:leading-7">
            {page.quickAnswer}
          </MarketingBody>
        </div>
        <div className="hairline border-t pt-3">
          {selfSend ? (
            <Link href={signatureHref(page.slug)} className="btn-primary">
              {ui.selfSendCtaLabel}
            </Link>
          ) : (
            <>
              <PriceFactsBlock
                locale={locale}
                facts={pricing}
                kinds={getLandingPriceBlockKinds(page.slug)}
              />
              <MarketingBody tone="strong" className="mt-2 text-sm font-medium leading-5">
                {dispatchNotice[locale]}
              </MarketingBody>
              {needsSignatureCheck ? (
                <MarketingBody className="mt-2 border-l-2 border-amber-400 pl-3 text-sm leading-5">
                  {references.signatureWarning}{" "}
                  <Link
                    href={signatureHref(page.slug)}
                    className="underline underline-offset-4"
                  >
                    {references.signatureLink}
                  </Link>
                </MarketingBody>
              ) : null}
              <Link href={draftHref} className="btn-primary mt-3 w-full sm:w-auto">
                {guideAction(locale, page.slug) ?? ui.ctaLabel}
              </Link>
            </>
          )}
        </div>
      </div>
    </MarketingSection>
  );
}

function LandingSteps({ page, ui }: { page: LandingPage; ui: LandingUi }) {
  return (
    <MarketingSection contentClassName="max-w-6xl" spacing="tight" trimTop>
      <div className="grid gap-6 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="section-label">{ui.stepsEyebrow}</p>
          <MarketingHeading
            as="h2"
            className="mt-3 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
          >
            {ui.stepsTitle}
          </MarketingHeading>
        </div>
        <div className="relative pl-5 sm:pl-9">
          <span
            aria-hidden="true"
            className="route-rail absolute bottom-3 left-0 top-3 w-[3px] rounded-full"
          />
          <ol>
            {page.steps.map((step, index) => (
              <li
                key={step.title}
                className="hairline grid grid-cols-[auto_1fr] gap-x-4 border-t py-4 first:border-t-0 first:pt-0 sm:gap-x-7"
              >
                <span className="numeral text-3xl font-semibold text-[var(--action-choice-active-fg)] sm:text-4xl dark:text-amber-200/90">
                  {index + 1}
                </span>
                <div className="pt-1">
                  <MarketingHeading
                    as="h3"
                    className="text-lg font-semibold tracking-[-0.02em] sm:text-xl"
                  >
                    {step.title}
                  </MarketingHeading>
                  <MarketingBody className="mt-2 text-sm leading-6 sm:text-base sm:leading-7">
                    {step.text}
                  </MarketingBody>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </MarketingSection>
  );
}

function LandingChecklistAndNotes({
  page,
  ui,
  locale,
}: {
  page: LandingPage;
  ui: LandingUi;
  locale: LandingLocale;
}) {
  const references = GUIDE_REFERENCE_UI[locale];
  const sample = getLetterSample(page.slug, locale);
  const sources = getGuideLegalSources(page.slug, locale);
  const example = getProcedureExample(page.slug, locale);
  return (
    <MarketingSection contentClassName="max-w-6xl" muted spacing="tight">
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="section-label">{ui.checklistEyebrow}</p>
          <MarketingHeading
            as="h2"
            className="mt-3 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
          >
            {ui.checklistTitle}
          </MarketingHeading>
          <ul className="mt-6">
            {page.checklist.map((item) => (
              <li
                key={item}
                className="hairline flex items-start gap-3 border-t py-3 first:border-t-0 first:pt-0"
              >
                <Check
                  aria-hidden="true"
                  className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400"
                  strokeWidth={2}
                />
                <MarketingBody className="text-sm leading-6">
                  {item}
                  {mentionsSignature(locale, item) ? (
                    <>
                      {" "}
                      <Link
                        href={signatureHref(page.slug)}
                        className="underline underline-offset-4"
                      >
                        {references.signatureLink}
                      </Link>
                    </>
                  ) : null}
                </MarketingBody>
              </li>
            ))}
          </ul>
          {sample ? (
            <figure className="mt-5 border-l-2 border-amber-400 pl-4">
              <figcaption className="section-label">{ui.sampleLabel}</figcaption>
              <blockquote className="mt-2 text-base leading-6">{sample}</blockquote>
            </figure>
          ) : null}
          {isSelfSendSlug(page.slug) ? null : (
            <Link
              href={getDraftingHref(page.slug)}
              className="btn-primary mt-5 w-full sm:w-auto"
            >
              {guideAction(locale, page.slug) ?? ui.ctaLabel}
            </Link>
          )}
        </div>

        <div>
          <p className="section-label">{ui.notesEyebrow}</p>
          <MarketingHeading
            as="h2"
            className="mt-3 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
          >
            {ui.notesTitle}
          </MarketingHeading>
          <div className="mt-6 space-y-6">
            {page.notes.map((note) => (
              <div
                key={note.title}
                className="hairline border-t pt-6 first:border-t-0 first:pt-0"
              >
                <MarketingHeading
                  as="h3"
                  className="text-base font-semibold tracking-[-0.01em]"
                >
                  {note.title}
                </MarketingHeading>
                <MarketingBody className="mt-2 max-w-prose text-sm leading-7">
                  {note.body}
                </MarketingBody>
                {note.link ? (
                  <p className="mt-2 text-sm">
                    <a href={note.link.href} className="underline underline-offset-4">
                      {note.link.label}
                    </a>
                  </p>
                ) : null}
              </div>
            ))}
          </div>
          {example ? (
            <p className="mt-4 text-sm leading-6">
              <a href={example.href} className="underline underline-offset-4">
                {example.label}
              </a>{" "}
              <time dateTime={LEGAL_SOURCES_CHECKED_ON}>({formatCheckedOn()})</time>
            </p>
          ) : null}
          {sources.length > 0 ? (
            <div className="hairline mt-8 border-t pt-6">
              <MarketingHeading
                as="h3"
                className="text-base font-semibold tracking-[-0.01em]"
              >
                {references.sourcesTitle}
              </MarketingHeading>
              <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm">
                {sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} className="underline underline-offset-4">
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
              <MarketingMeta className="mt-3 text-xs leading-5">
                {references.sourcesCheckedOn(formatCheckedOn())} {references.sourcesNote}
              </MarketingMeta>
            </div>
          ) : null}
        </div>
      </div>
    </MarketingSection>
  );
}
