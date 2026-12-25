import { useLocale, useTranslations } from "next-intl";
import type { PublicPricingResponse } from "@episto/shared";
import { getPricingCopy, type SiteLocale } from "../../lib/pricing-copy";
import { derivePricingFacts, formatChf } from "../../lib/pricing-facts";
import { MarketingBody } from "./typography";

// "From" price for the hero. Prices are never hardcoded: the server passes the
// snapshot it already checked (getTrustedPublicPricing), so the amount is in
// the HTML and the browser loads no pricing code. Without a trustworthy
// snapshot the line states no amount.
export function HeroPrice({ pricing }: { pricing: PublicPricingResponse | null }) {
  const t = useTranslations("marketing");
  const copy = getPricingCopy(useLocale() as SiteLocale);
  const facts = derivePricingFacts(pricing);
  const label = pricing
    ? t("pricingFrom", { price: formatChf(pricing.standard.totalCents) })
    : t("pricingFromFallback");

  return (
    <MarketingBody as="p" className="mt-5 text-sm leading-5">
      <span className="font-semibold text-[var(--app-fg)]">
        {label}
        {pricing ? (
          <>
            {" "}
            ·{" "}
            {t("homepage.hero.registeredFrom", {
              price: formatChf(pricing.registered.totalCents),
            })}
          </>
        ) : null}
      </span>
      {facts &&
      facts.standard.perPageCents !== null &&
      facts.standard.perPageCents === facts.registered.perPageCents ? (
        <span className="mt-1 block">
          {copy.perPage(formatChf(facts.standard.perPageCents), facts.standard.maxPages)}
        </span>
      ) : null}
      <span className="block text-[var(--app-muted)]">
        {t("homepage.hero.priceReassurance")}
      </span>
    </MarketingBody>
  );
}
