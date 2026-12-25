import { getTranslations } from "next-intl/server";
import type { Locale } from "../../i18n/routing";
import { JsonLd } from "../../components/marketing/JsonLd";
import { ConfidenceBlock } from "../../components/marketing/ConfidenceBlock";
import { DispatchJourney } from "../../components/marketing/DispatchJourney";
import { FinalCTABand } from "../../components/marketing/FinalCTABand";
import { HomepageHero } from "../../components/marketing/HomepageHero";
import { HowItWorksSteps } from "../../components/marketing/HowItWorksSteps";
import { MarketingLayout } from "../../components/marketing/MarketingLayout";
import { PricingFromText } from "../../components/marketing/PricingFromText";
import { TrustStrip } from "../../components/marketing/TrustStrip";
import { UseCaseGrid } from "../../components/marketing/UseCaseGrid";
import { PopularTemplates } from "../../components/marketing/PopularTemplates";
import {
  buildMarketingMetadata,
  buildOrganizationJsonLd,
  buildServiceJsonLd,
  buildWebsiteJsonLd,
} from "../../lib/marketing-seo";
import { getPricingFacts, getServicePriceBand } from "../../lib/server-pricing";
import { getDraftingHref } from "../../lib/drafting-url";
import { MarketingSection } from "../../components/marketing/primitives";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });

  return buildMarketingMetadata({
    locale,
    pathname: "",
    title: t("home.title"),
    description: t("home.description"),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "marketing" });
  const seo = await getTranslations({ locale, namespace: "seo" });
  const priceBand = await getServicePriceBand();
  const pricing = await getPricingFacts();
  const initialStandardPrice = priceBand
    ? `${priceBand.currency} ${priceBand.lowPrice}`
    : undefined;

  return (
    <>
      <JsonLd
        data={[
          buildOrganizationJsonLd(),
          buildWebsiteJsonLd(),
          buildServiceJsonLd({
            locale,
            title: seo("home.title"),
            description: seo("home.description"),
            pricing,
          }),
        ]}
      />
      <MarketingLayout mainClassName="transition-colors dark:text-zinc-50">
        <HomepageHero initialPrice={initialStandardPrice} />
        <TrustStrip />
        <HowItWorksSteps />
        <DispatchJourney />
        <ConfidenceBlock />
        <UseCaseGrid />
        <PopularTemplates locale={locale} />
        <MarketingSection>
          <FinalCTABand
            title={t("ctaTitle")}
            body={
              <PricingFromText
                initialPrice={initialStandardPrice}
                titleClassName="text-4xl font-semibold tracking-[-0.05em] sm:text-5xl md:text-6xl"
                noteClassName="mt-3 max-w-lg text-sm leading-relaxed sm:mt-4 sm:text-base"
              />
            }
            primaryAction={{ href: getDraftingHref(), label: t("ctaButton") }}
          />
        </MarketingSection>
      </MarketingLayout>
    </>
  );
}
