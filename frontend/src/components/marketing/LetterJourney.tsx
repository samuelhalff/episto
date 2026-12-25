import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslations } from "next-intl";
import { buildLetterJourney, LETTER_JOURNEY_NAMESPACE } from "@/lib/letter-journey";
import { MarketingSection } from "./primitives";
import { MarketingBody, MarketingHeading } from "./typography";

/**
 * The shared "how your letter is sent" section. Home, pricing, help and every
 * guide render this component, so the order of steps, who prints and posts,
 * and what record the customer receives read the same everywhere.
 */
export function LetterJourney({
  muted = false,
  action,
}: {
  muted?: boolean;
  /** Optional call to action rendered right after the journey (home page). */
  action?: ReactNode;
}) {
  const t = useTranslations(LETTER_JOURNEY_NAMESPACE);
  const journey = buildLetterJourney((key) => t(key));

  return (
    <MarketingSection contentClassName="max-w-6xl" muted={muted} spacing="tight">
      <div id="letter-journey" className="scroll-mt-24">
        <div className="grid gap-3 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-16">
          <div>
            <p className="section-label">{journey.eyebrow}</p>
            <MarketingHeading
              as="h2"
              className="mt-2 text-2xl font-semibold tracking-tight"
            >
              {journey.title}
            </MarketingHeading>
          </div>
          <MarketingBody className="max-w-prose text-sm leading-6 sm:text-base sm:leading-7">
            {journey.intro}
          </MarketingBody>
        </div>

        <details className="hairline group mt-4 border-y">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
            {t("details")}
            <ChevronDown
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[var(--app-muted)] transition-transform duration-200 group-open:rotate-180"
            />
          </summary>
          <ol className="mt-4 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
            {journey.steps.map((step, index) => (
              <li
                key={step.id}
                className="hairline border-t-2 border-[var(--app-fg)] pt-4"
              >
                <span
                  aria-hidden="true"
                  className="numeral font-serif text-3xl font-normal leading-none text-[var(--app-fg)] sm:text-4xl"
                >
                  {index + 1}
                </span>
                <MarketingHeading
                  as="h3"
                  className="mt-3 text-base font-semibold tracking-[-0.01em] sm:text-lg"
                >
                  {step.title}
                </MarketingHeading>
                <MarketingBody className="mt-1.5 text-sm leading-6">
                  {step.body}
                </MarketingBody>
              </li>
            ))}
          </ol>

          <MarketingHeading
            as="h3"
            className="mt-8 text-lg font-semibold tracking-[-0.02em] sm:text-xl"
          >
            {journey.evidenceTitle}
          </MarketingHeading>
          <dl className="my-5 grid gap-x-8 gap-y-6 sm:grid-cols-3">
            {journey.evidence.map((item) => (
              <div key={item.id} className="hairline border-t pt-4">
                <dt>
                  <MarketingBody
                    as="span"
                    tone="emphasis"
                    className="text-sm font-semibold"
                  >
                    {item.title}
                  </MarketingBody>
                </dt>
                <dd className="mt-1.5">
                  <MarketingBody className="text-sm leading-6">{item.body}</MarketingBody>
                </dd>
              </div>
            ))}
          </dl>
        </details>
        {action ? <div className="mt-6">{action}</div> : null}
      </div>
    </MarketingSection>
  );
}
