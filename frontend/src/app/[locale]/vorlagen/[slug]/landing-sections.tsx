/**
 * Lower sections of a /vorlagen guide page (FAQ and related guides), split out
 * of page.tsx to keep the route under the file-size limit. Server-only.
 */
import { ArrowRight, ChevronDown } from "lucide-react";
import type { Locale } from "@/i18n/routing";
import { Link } from "@/i18n/navigation";
import { MarketingSection } from "@/components/marketing/primitives";
import {
  MarketingBody,
  MarketingHeading,
  MarketingMeta,
} from "@/components/marketing/typography";
import { getLandingPage, type LandingPage, type LandingUi } from "@/lib/landing-content";

export function LandingFaq({
  faqs,
  ui,
}: {
  faqs: Array<{ question: string; answer: string }>;
  ui: LandingUi;
}) {
  return (
    <MarketingSection contentClassName="max-w-6xl" spacing="tight">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-16">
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
                <ChevronDown
                  aria-hidden="true"
                  className="h-4 w-4 shrink-0 text-[var(--app-muted)] transition-transform duration-200 group-open:rotate-180"
                />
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

export function LandingRelated({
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
    <MarketingSection contentClassName="max-w-6xl" muted spacing="tight" trimTop>
      <p className="section-label">{ui.relatedEyebrow}</p>
      <MarketingHeading
        as="h2"
        className="mt-3 text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
      >
        {ui.relatedTitle}
      </MarketingHeading>
      <ul className="mt-4 grid gap-x-12 sm:grid-cols-2">
        {related.map((entry) => (
          <li key={entry.slug} className="hairline border-t">
            <Link href={`/vorlagen/${entry.slug}`} className="group block py-3">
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
