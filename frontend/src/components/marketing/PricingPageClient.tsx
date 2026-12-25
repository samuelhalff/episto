"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import { usePublicPricing } from "@/hooks/use-public-pricing";
import { buildPricingFaqs } from "./faq-content";
import { PricingCtaSection } from "./PricingCta";
import { PricingFaqSection } from "./PricingFaq";
export { PricingHeroPanel } from "./PricingHero";
import { PricingTiersSection } from "./PricingTiers";

export function PricingBreakdownSection() {
  const t = useTranslations("pricing");
  const helpT = useTranslations("help");
  const pricing = usePublicPricing();
  const standard = pricing.data?.standard ?? null;
  const registered = pricing.data?.registered ?? null;
  const provider = pricing.data?.providerBreakdown ?? null;
  const hasPricingData = Boolean(pricing.data);
  const showPriceSections = pricing.isLoading || hasPricingData;
  const showMissingPricingNotice =
    pricing.isError && !pricing.isLoading && !hasPricingData;
  const pricingFaqs = useMemo(() => buildPricingFaqs(helpT), [helpT]);

  return (
    <>
      <PricingTiersSection
        loading={pricing.isLoading}
        provider={provider}
        registered={registered}
        showMissingPricingNotice={showMissingPricingNotice}
        showPriceSections={showPriceSections}
        standard={standard}
        t={t}
      />
      <PricingFaqSection pricingFaqs={pricingFaqs} />
      <PricingCtaSection />
    </>
  );
}
