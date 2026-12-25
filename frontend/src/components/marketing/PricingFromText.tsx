import { useTranslations } from "next-intl";
import type { PublicPricingResponse } from "@episto/shared";
import { formatChf } from "../../lib/pricing-facts";
import { MarketingBody, MarketingHeading } from "./typography";

/**
 * "From" price and its note for the closing band, from the snapshot the server
 * already checked (getTrustedPublicPricing); no amount without one.
 */
export function PricingFromText({
  pricing,
  titleClassName,
  noteClassName,
}: {
  pricing: PublicPricingResponse | null;
  titleClassName: string;
  noteClassName: string;
}) {
  const t = useTranslations("marketing");
  const standard = pricing?.standard ?? null;
  const provider = pricing?.providerBreakdown ?? null;
  const standardReferenceExample = provider?.pageCountExamples.standard[0] ?? null;

  const title = standard
    ? t("pricingFrom", { price: formatChf(standard.totalCents) })
    : t("pricingFromFallback");

  const note =
    standard && provider && standardReferenceExample && standard.swissMailMarkupCents > 0
      ? t("pricingNotes", {
          service: formatChf(standard.swissMailMarkupCents),
          printedPages: standardReferenceExample.pageCount,
          physicalSheets: standardReferenceExample.pageCount,
          envelopeFormat: provider.referenceScenario.envelopeSize,
        })
      : t("pricingNotesFallback");

  return (
    <>
      <MarketingHeading as="p" tone="accent" className={titleClassName}>
        {title}
      </MarketingHeading>
      <MarketingBody as="p" tone="accentMuted" className={noteClassName}>
        {note}
      </MarketingBody>
    </>
  );
}
