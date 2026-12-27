import { getTranslations } from "next-intl/server";
import type { Locale } from "@/i18n/routing";
import { JsonLd } from "@/components/marketing/JsonLd";
import { PriceFactsBlock } from "@/components/marketing/PriceFactsBlock";
import { MarketingHero } from "@/components/marketing/MarketingHero";
import { LetterJourney } from "@/components/marketing/LetterJourney";
import { MarketingLayout } from "@/components/marketing/MarketingLayout";
import { PricingBreakdownSection } from "@/components/marketing/PricingPageClient";
import { buildMarketingMetadata, buildServiceJsonLd } from "@/lib/marketing-seo";
import { getTrustedPublicPricing } from "@/lib/server-pricing";
import { derivePricingFacts } from "@/lib/pricing-facts";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "seo" });

  return buildMarketingMetadata({
    locale,
    pathname: "/pricing",
    title: t("pricing.title"),
    description: t("pricing.description"),
  });
}

export default async function PricingPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricing" });
  const seo = await getTranslations({ locale, namespace: "seo" });
  // One snapshot: rendered into the initial HTML (no loading placeholders, no
  // layout shift) and the source of the structured offers.
  const pricing = await getTrustedPublicPricing();
  const facts = derivePricingFacts(pricing);

  return (
    <>
      <JsonLd
        data={buildServiceJsonLd({
          locale,
          title: seo("pricing.title"),
          description: seo("pricing.description"),
          pathname: "/pricing",
          pricing: facts,
        })}
      />
      <MarketingLayout>
        <MarketingHero
          eyebrow={t("noHiddenFees")}
          title={t("title")}
          subtitle={
            facts ? (
              // The amounts are stated once, in the tariff rows below.
              <PriceFactsBlock locale={locale} facts={facts} kinds={[]} />
            ) : (
              t("subtitle")
            )
          }
          primaryAction={{ href: "/draft/new", label: t("cta") }}
          {...(facts
            ? { secondaryAction: { href: "#calculator", label: t("simulatorTitle") } }
            : {})}
        />
        <PricingBreakdownSection pricing={pricing} />
        <LetterJourney muted />
      </MarketingLayout>
    </>
  );
}
