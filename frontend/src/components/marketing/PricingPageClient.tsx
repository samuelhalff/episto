"use client";

import { useMemo } from "react";
import type { PublicPricingResponse } from "@episto/shared";
import { useTranslations } from "next-intl";
import { usePricing } from "@/hooks/use-pricing";
import { buildPricingFaqs } from "./faq-content";
import { PricingCtaSection } from "./PricingCta";
import { PricingFaqSection } from "./PricingFaq";
export { PricingHeroPanel } from "./PricingHero";
import { PricingTiersSection } from "./PricingTiers";

export function PricingBreakdownSection({
  initialPricing,
}: {
  initialPricing?: PublicPricingResponse | null | undefined;
}) {
  const t = useTranslations("pricing");
  // Root translator: journey FAQs live in the shared `letterJourney` namespace.
  const faqT = useTranslations();
  const pricing = usePricing({ initialData: initialPricing });
  const standard = pricing.data?.standard ?? null;
  const registered = pricing.data?.registered ?? null;
  const provider = pricing.data?.providerBreakdown ?? null;
  const hasPricingData = Boolean(pricing.data);
  const showPriceSections = pricing.isLoading || hasPricingData;
  const showMissingPricingNotice =
    pricing.isError && !pricing.isLoading && !hasPricingData;
  const pricingFaqs = useMemo(() => buildPricingFaqs((key) => faqT(key)), [faqT]);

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
