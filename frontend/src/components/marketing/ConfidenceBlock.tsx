import { useTranslations } from "next-intl";
import { EditorialHeader, MarketingSection } from "./primitives";
import { MarketingBody, MarketingHeading } from "./typography";

const cardKeys = ["structured", "review", "privacy"] as const;

export function ConfidenceBlock() {
  const t = useTranslations("marketing");

  return (
    <MarketingSection muted contentClassName="max-w-6xl" spacing="tight">
      <div className="grid gap-5 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-10">
        <EditorialHeader
          eyebrow={t("homepage.confidence.eyebrow")}
          title={t("homepage.confidence.title")}
          intro={t("homepage.confidence.intro")}
          className="lg:sticky lg:top-28 lg:self-start"
        />

        <dl className="grid gap-x-8 sm:grid-cols-2">
          {cardKeys.map((key) => (
            <div
              key={key}
              className="hairline border-t py-3 first:border-t-0 first:pt-0 sm:first:col-span-2 last:pb-0"
            >
              <MarketingHeading
                as="dt"
                className="text-lg font-semibold tracking-[-0.02em] sm:text-xl"
              >
                {t(`homepage.confidence.cards.${key}.title`)}
              </MarketingHeading>
              {key === "structured" ? (
                // The before/after example, set as an excerpt of the printed letter.
                <dd className="mt-2 max-w-2xl rounded-sm border border-[var(--app-border)] bg-white p-4 font-serif text-[15px] leading-7 text-zinc-800 shadow-[0_10px_30px_rgba(22,22,22,0.10)] sm:p-6">
                  {t(`homepage.confidence.cards.${key}.body`)}
                </dd>
              ) : (
                <MarketingBody as="dd" className="mt-1 max-w-2xl text-sm leading-6">
                  {t(`homepage.confidence.cards.${key}.body`)}
                </MarketingBody>
              )}
            </div>
          ))}
        </dl>
      </div>
    </MarketingSection>
  );
}
