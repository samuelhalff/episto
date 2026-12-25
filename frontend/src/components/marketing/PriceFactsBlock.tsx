import { describeDeliveryPrice, getPricingCopy, type SiteLocale } from "@/lib/pricing-copy";
import type { DeliveryKind, PricingFacts } from "@/lib/pricing-facts";
import { MarketingBody, MarketingMeta } from "./typography";

/**
 * Compact tariff shown next to a page's first call to action. Server-rendered
 * from the derived pricing facts, so the amounts are in the initial HTML and
 * match the JSON-LD offers and llms.txt. Without trustworthy facts it states
 * only that the exact price is shown before payment.
 */
export function PriceFactsBlock({
  locale,
  facts,
  kinds,
  className,
}: {
  locale: SiteLocale;
  facts: PricingFacts | null;
  kinds: readonly DeliveryKind[];
  className?: string | undefined;
}) {
  const copy = getPricingCopy(locale);

  if (!facts) {
    return (
      <MarketingMeta as="p" className={className ?? ""} data-price-facts="unavailable">
        {copy.unavailable}
      </MarketingMeta>
    );
  }

  return (
    <div className={className} data-price-facts="available">
      <MarketingBody as="p" tone="emphasis" className="text-sm font-semibold">
        {copy.blockTitle}
      </MarketingBody>
      <dl className="mt-2 space-y-1 text-sm leading-6">
        {kinds.map((kind) => (
          <div key={kind} className="flex flex-wrap gap-x-2">
            <MarketingBody as="dt" tone="emphasis" className="font-medium">
              {copy.deliveryLabel[kind]}:
            </MarketingBody>
            <MarketingBody as="dd" className="numeral">
              {describeDeliveryPrice(locale, facts[kind])}
            </MarketingBody>
          </div>
        ))}
      </dl>
      <MarketingMeta as="p" className="mt-1 text-xs leading-5">
        {copy.included(facts.vatIncluded)}
      </MarketingMeta>
    </div>
  );
}
