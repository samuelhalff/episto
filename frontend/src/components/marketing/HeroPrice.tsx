import { useLocale, useTranslations } from "next-intl";
import { Link } from "../../i18n/navigation";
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
  const prices = useTranslations("pricing");
  const copy = getPricingCopy(useLocale() as SiteLocale);
  const facts = derivePricingFacts(pricing);
  const label = facts
    ? t("pricingFrom", { price: formatChf(facts.standard.firstPageCents) })
    : t("pricingFromFallback");

  return (
    <MarketingBody as="p" className="mt-5 text-sm leading-5">
      <span className="font-semibold text-[var(--app-fg)]">
        {label}
        {facts ? (
          <>
            {" "}
            ·{" "}
            {t("homepage.hero.registeredFrom", {
              price: formatChf(facts.registered.firstPageCents),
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
      <Link
        href={facts ? "/pricing#calculator" : "/pricing"}
        className="inline-flex min-h-11 items-center rounded-sm font-semibold text-[var(--app-fg)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2"
      >
        {facts ? prices("simulatorTitle") : t("nav.pricing")}
      </Link>
    </MarketingBody>
  );
}
