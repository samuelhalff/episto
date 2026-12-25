"use client";

import { useMemo } from "react";
import type { PublicPricingResponse } from "@episto/shared";
import { useTranslations } from "next-intl";
import { usePublicPricing } from "@/hooks/use-public-pricing";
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
  // FAQ keys are root keys ("help.…" or "letterJourney.…"); only the scoped
  // namespaces sent to the browser are read, never the whole dictionary.
  const helpT = useTranslations("help");
  const journeyT = useTranslations("letterJourney");
  const pricing = usePublicPricing({ initialData: initialPricing });
  const standard = pricing.data?.standard ?? null;
  const registered = pricing.data?.registered ?? null;
  const provider = pricing.data?.providerBreakdown ?? null;
  const hasPricingData = Boolean(pricing.data);
  const showPriceSections = pricing.isLoading || hasPricingData;
  const showMissingPricingNotice =
    pricing.isError && !pricing.isLoading && !hasPricingData;
  const pricingFaqs = useMemo(
    () =>
      buildPricingFaqs((key) =>
        key.startsWith("letterJourney.")
          ? journeyT(key.slice("letterJourney.".length))
          : helpT(key.slice("help.".length)),
      ),
    [helpT, journeyT],
  );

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
