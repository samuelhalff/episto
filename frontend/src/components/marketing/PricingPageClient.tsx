"use client";

import { useMemo } from "react";
import type { PublicPricingResponse } from "@episto/shared";
import { useTranslations } from "next-intl";
import { buildPricingFaqs } from "./faq-content";
import { PricingCtaSection } from "./PricingCta";
import { PricingFaqSection } from "./PricingFaq";
export { PricingHeroPanel } from "./PricingHero";
import { PricingTiersSection } from "./PricingTiers";

/**
 * Pricing breakdown, rendered from the snapshot the server already checked
 * (getTrustedPublicPricing): the amounts are in the server HTML and the
 * browser fetches and validates nothing. `null` means no trustworthy snapshot,
 * so the page states no amount and shows the missing-pricing notice.
 */
export function PricingBreakdownSection({
  pricing,
}: {
  pricing: PublicPricingResponse | null;
}) {
  const t = useTranslations("pricing");
  // FAQ keys are root keys ("help.…" or "letterJourney.…"); only the scoped
  // namespaces sent to the browser are read, never the whole dictionary.
  const helpT = useTranslations("help");
  const journeyT = useTranslations("letterJourney");
  const standard = pricing?.standard ?? null;
  const registered = pricing?.registered ?? null;
  const provider = pricing?.providerBreakdown ?? null;
  const hasPricingData = Boolean(pricing);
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
        syncedOn={pricing?.sync.lastSyncedAt.slice(0, 10)}
        loading={false}
        provider={provider}
        registered={registered}
        showMissingPricingNotice={!hasPricingData}
        showPriceSections={hasPricingData}
        standard={standard}
        t={t}
      />
      <PricingFaqSection pricingFaqs={pricingFaqs} />
      <PricingCtaSection />
    </>
  );
}
