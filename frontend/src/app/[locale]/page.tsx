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
import { getTrustedPublicPricing } from "../../lib/server-pricing";
import { derivePricingFacts } from "../../lib/pricing-facts";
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
  // One checked snapshot feeds the hero, the closing band and the offers; the
  // browser receives the amounts in the HTML and fetches no pricing itself.
  const snapshot = await getTrustedPublicPricing();
  const pricing = derivePricingFacts(snapshot);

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
        <HomepageHero pricing={snapshot} />
        <TrustStrip />
        <HowItWorksSteps />
        <PopularTemplates locale={locale} />
        <DispatchJourney />
        <ConfidenceBlock />
        <UseCaseGrid />
        <MarketingSection spacing="tight" trimTop>
          <FinalCTABand
            title={t("ctaTitle")}
            body={
              <PricingFromText
                pricing={snapshot}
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
