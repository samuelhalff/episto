import {
  describeDeliveryPrice,
  getPricingCopy,
  type SiteLocale,
} from "@/lib/pricing-copy";
import { formatChf, type DeliveryKind, type PricingFacts } from "@/lib/pricing-facts";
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
        {copy.payment}
      </MarketingMeta>
    );
  }

  const sharedIncrement =
    kinds.length === 2 &&
    facts.standard.maxPages === facts.registered.maxPages &&
    facts.standard.perPageCents === facts.registered.perPageCents
      ? facts.standard.perPageCents
      : null;

  return (
    <div className={className} data-price-facts="available">
      <MarketingBody as="p" tone="emphasis" className="text-sm font-semibold">
        {copy.blockTitle} · {copy.included(facts.vatIncluded)}
      </MarketingBody>
      {kinds.length > 0 ? (
        <dl className="mt-1 text-sm leading-5">
          {kinds.map((kind) => (
            <div key={kind} className="flex flex-wrap justify-between gap-x-2">
              <MarketingBody as="dt" tone="emphasis" className="font-medium">
                {copy.deliveryLabel[kind]}:
              </MarketingBody>
              <MarketingBody as="dd" className="numeral">
                {sharedIncrement === null
                  ? describeDeliveryPrice(locale, facts[kind])
                  : copy.firstPage(formatChf(facts[kind].firstPageCents))}
              </MarketingBody>
            </div>
          ))}
        </dl>
      ) : null}
      {sharedIncrement !== null ? (
        <MarketingBody className="mt-1 text-sm leading-5">
          {copy.perPage(formatChf(sharedIncrement), facts.standard.maxPages)}
        </MarketingBody>
      ) : null}
      <MarketingMeta as="p" className="mt-1 text-sm leading-5">
        {copy.payment}
      </MarketingMeta>
    </div>
  );
}
