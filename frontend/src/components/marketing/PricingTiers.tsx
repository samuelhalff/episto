import { getPerPageIncrementDisplayPrice } from "./pricing-calculations";
import { MarketingNotice, MarketingSection } from "./primitives";
import { PriceAmount } from "./pricing-shared";
import { PricingSimulator } from "./PricingSimulator";
import type { PricingProvider, PricingTier } from "./pricing-types";
import { MarketingBody, MarketingHeading } from "./typography";

type TranslationValues = Record<string, string | number | Date>;
type TranslationFn = (key: string, values?: TranslationValues) => string;

function TariffRow({
  title,
  caption,
  evidence,
  note,
  loading,
  price,
  fallback,
}: {
  title: string;
  caption: string;
  evidence: string;
  note?: string | undefined;
  loading: boolean;
  price: string | undefined;
  fallback: string;
}) {
  // Each row is one <div> group directly inside the <dl>, holding only its
  // <dt> and <dd> elements (axe definition-list / dlitem). The grid places the
  // price beside the title on wider screens; source order keeps it last.
  return (
    <div className="hairline flex flex-col gap-1.5 border-t py-5 first:border-t-0 first:pt-0 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-x-12 sm:gap-y-0">
      <MarketingHeading
        as="dt"
        className="min-w-0 text-lg font-semibold tracking-[-0.02em] sm:col-start-1 sm:row-start-1 sm:text-xl"
      >
        {title}
      </MarketingHeading>
      <dd className="min-w-0 sm:col-span-2 sm:col-start-1 sm:row-start-2 sm:mt-1.5">
        <MarketingBody className="text-sm leading-6">
          {caption} · {evidence}
        </MarketingBody>
        {note ? (
          <MarketingBody tone="muted" className="mt-1 text-sm">
            {note}
          </MarketingBody>
        ) : null}
      </dd>
      <MarketingHeading
        as="dd"
        className="numeral shrink-0 text-3xl font-semibold tracking-[-0.03em] sm:col-start-2 sm:row-start-1 sm:text-4xl"
      >
        <PriceAmount loading={loading} value={price} fallback={fallback} />
      </MarketingHeading>
    </div>
  );
}

function PricingTariff({
  loading,
  provider,
  registered,
  standard,
  t,
}: {
  loading: boolean;
  provider: PricingProvider | null;
  registered: PricingTier | null;
  standard: PricingTier | null;
  t: TranslationFn;
}) {
  const standardPerPage = provider
    ? getPerPageIncrementDisplayPrice(provider.pageCountExamples.standard)
    : undefined;
  const registeredPerPage = provider
    ? getPerPageIncrementDisplayPrice(provider.pageCountExamples.registered)
    : undefined;

  return (
    <div>
      <MarketingHeading
        as="h2"
        className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
      >
        {t("summaryCardTitle")}
      </MarketingHeading>
      <dl className="mt-5 max-w-3xl">
        <TariffRow
          title={t("standardOptionTitle")}
          evidence={t("standardEvidence")}
          caption={t("priceCaption")}
          note={
            !loading && standardPerPage
              ? `${t("standardAdditionalPageLabel")} ${standardPerPage}`
              : undefined
          }
          loading={loading}
          price={standard?.displayPrice}
          fallback={t("priceUnavailable")}
        />
        <TariffRow
          title={t("registeredOptionTitle")}
          evidence={t("registeredEvidence")}
          caption={t("priceCaption")}
          note={
            !loading && registeredPerPage
              ? `${t("registeredAdditionalPageLabel")} ${registeredPerPage}`
              : undefined
          }
          loading={loading}
          price={registered?.displayPrice}
          fallback={t("priceUnavailable")}
        />
      </dl>
    </div>
  );
}

export function PricingTiersSection({
  syncedOn,
  loading,
  provider,
  registered,
  showMissingPricingNotice,
  showPriceSections,
  standard,
  t,
}: {
  loading: boolean;
  provider: PricingProvider | null;
  registered: PricingTier | null;
  syncedOn?: string | undefined;
  showMissingPricingNotice: boolean;
  showPriceSections: boolean;
  standard: PricingTier | null;
  t: TranslationFn;
}) {
  return (
    <MarketingSection spacing="tight" trimTop trimBottom>
      <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-14">
        {showMissingPricingNotice ? (
          <MarketingNotice>
            <MarketingBody>{t("pricingUnavailableBody")}</MarketingBody>
          </MarketingNotice>
        ) : null}

        {showPriceSections ? (
          <>
            <div>
              <PricingTariff
                loading={loading}
                provider={provider}
                registered={registered}
                standard={standard}
                t={t}
              />

              {syncedOn ? (
                <MarketingBody className="mt-3 text-sm" tone="muted">
                  {t("tariffDate")}{" "}
                  <time dateTime={syncedOn}>
                    {syncedOn.split("-").reverse().join(".")}
                  </time>
                </MarketingBody>
              ) : null}
            </div>

            {provider ? (
              <PricingSimulator loading={loading} provider={provider} />
            ) : loading ? (
              // Only reached when the server had no snapshot and the client is
              // still fetching: hold the simulator's space so it cannot shift
              // the page when it appears.
              <div
                aria-hidden="true"
                data-simulator-placeholder
                className="hairline min-h-[23rem] rounded-[1.5rem] border sm:min-h-[17rem]"
              />
            ) : null}
          </>
        ) : null}
      </div>
    </MarketingSection>
  );
}
