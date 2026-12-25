import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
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
  GUIDE_REFERENCE_UI,
  mentionsSignature,
} from "@/lib/landing/legal-sources";
import { getDraftingHref } from "@/lib/drafting-url";

/** Where self-send guides point instead of the send flow. */
const SIGNATURE_HREF = "/signature-requirements";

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
        <MarketingSection spacing="compact" trimTop>
          <MarketingMeta className="max-w-3xl text-xs leading-5">
            {ui.disclaimer}
          </MarketingMeta>
        </MarketingSection>
        <MarketingSection>
          {selfSend ? (
            <FinalCTABand
              title={ui.selfSendBandTitle}
              body={ui.selfSendBandBody}
              primaryAction={{ href: SIGNATURE_HREF, label: ui.selfSendCtaLabel }}
            />
          ) : (
            <FinalCTABand
              title={ui.ctaBandTitle}
              body={ui.ctaBandBody}
              primaryAction={{ href: draftHref, label: ui.ctaLabel }}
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
  return (
    <MarketingSection spacing="compact">
      <nav aria-label={ui.breadcrumbLabel}>
        <MarketingMeta as="ol" className="flex flex-wrap items-center gap-2 text-xs">
          {breadcrumbs.map((crumb, index) => {
            const isCurrent = index === breadcrumbs.length - 1;
            return (
              <li key={crumb.url} className="flex items-center gap-2">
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

      <div className="mt-6 max-w-3xl">
        <p className="section-label">{page.category}</p>
        <MarketingHeading
          as="h1"
          tone="hero"
          className="mt-3 text-3xl font-semibold leading-[1.05] tracking-[-0.04em] sm:text-4xl md:text-5xl"
        >
          {page.h1}
        </MarketingHeading>

        {/* Definition-first quick answer (above the fold) for GEO. */}
        <div className="letter-sheet mt-6 rounded-[1.5rem] p-6 sm:p-7">
          <p className="section-label">{ui.quickAnswerLabel}</p>
          <MarketingBody className="mt-2 text-base leading-7">
            {page.quickAnswer}
          </MarketingBody>
        </div>

        <div className="mt-7">
          {selfSend ? (
            <Link href={SIGNATURE_HREF} className="btn-primary">
              {ui.selfSendCtaLabel}
            </Link>
          ) : (
            <>
              <Link href={draftHref} className="btn-primary">
                {ui.ctaLabel}
              </Link>
              <PriceFactsBlock
                className="mt-5 max-w-xl"
                locale={locale}
                facts={pricing}
                kinds={getLandingPriceBlockKinds(page.slug)}
              />
            </>
          )}
        </div>
      </div>
    </MarketingSection>
  );
}

function LandingSteps({ page, ui }: { page: LandingPage; ui: LandingUi }) {
  return (
    <MarketingSection contentClassName="max-w-6xl" spacing="tight">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="section-label">{ui.stepsEyebrow}</p>
          <MarketingHeading
            as="h2"
            className="mt-3 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
          >
            {ui.stepsTitle}
          </MarketingHeading>
        </div>
        <ol className="relative pl-7 sm:pl-9">
          <span
            aria-hidden="true"
            className="route-rail absolute bottom-3 left-0 top-3 w-[3px] rounded-full"
          />
          {page.steps.map((step, index) => (
            <li
              key={step.title}
              className="hairline grid grid-cols-[auto_1fr] gap-x-5 border-t py-7 first:border-t-0 first:pt-0 sm:gap-x-7"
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
  const sources = getGuideLegalSources(page.slug, locale);
  return (
    <MarketingSection contentClassName="max-w-6xl" muted spacing="tight">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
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
                        href="/signature-requirements"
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
          {sources.length > 0 ? (
            <div className="hairline mt-8 border-t pt-6">
              <MarketingHeading as="h3" className="text-base font-semibold tracking-[-0.01em]">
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

function LandingFaq({
  faqs,
  ui,
}: {
  faqs: Array<{ question: string; answer: string }>;
  ui: LandingUi;
}) {
  return (
    <MarketingSection contentClassName="max-w-6xl" spacing="tight">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <MarketingHeading
            as="h2"
            className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
          >
            {ui.faqTitle}
          </MarketingHeading>
        </div>
        <div>
          {faqs.map((faq) => (
            <details
              key={faq.question}
              className="hairline group border-t py-4 first:border-t-0 first:pt-0"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60">
                <MarketingBody
                  as="span"
                  tone="emphasis"
                  className="text-base font-semibold tracking-[-0.01em]"
                >
                  {faq.question}
                </MarketingBody>
                <span
                  aria-hidden="true"
                  className="text-[var(--app-muted)] transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <MarketingBody className="mt-3 max-w-2xl text-sm leading-7">
                {faq.answer}
              </MarketingBody>
            </details>
          ))}
        </div>
      </div>
    </MarketingSection>
  );
}

function LandingRelated({
  page,
  ui,
  locale,
}: {
  page: LandingPage;
  ui: LandingUi;
  locale: Locale;
}) {
  const related = page.related
    .map((slug) => getLandingPage(locale, slug))
    .filter((entry): entry is LandingPage => Boolean(entry));

  if (related.length === 0) return null;

  return (
    <MarketingSection contentClassName="max-w-6xl" muted spacing="tight">
      <p className="section-label">{ui.relatedEyebrow}</p>
      <MarketingHeading
        as="h2"
        className="mt-3 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
      >
        {ui.relatedTitle}
      </MarketingHeading>
      <ul className="mt-8 grid gap-x-12 sm:grid-cols-2">
        {related.map((entry) => (
          <li key={entry.slug} className="hairline border-t">
            <Link href={`/vorlagen/${entry.slug}`} className="group block py-5">
              <MarketingMeta as="span" className="block text-xs tracking-normal">
                {entry.category}
              </MarketingMeta>
              <span className="mt-2 flex items-baseline justify-between gap-4">
                <MarketingHeading
                  as="span"
                  className="text-base font-semibold tracking-[-0.01em] group-hover:underline"
                >
                  {entry.h1}
                </MarketingHeading>
                <ArrowRight
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 translate-y-0.5 text-[var(--app-muted)] transition-transform group-hover:translate-x-0.5"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </MarketingSection>
  );
}
