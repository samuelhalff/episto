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
  buildFaqJsonLd,
  buildMarketingMetadata,
  buildOrganizationJsonLd,
  buildServiceJsonLd,
  buildWebsiteJsonLd,
} from "../../lib/marketing-seo";
import { getTrustedPublicPricing } from "../../lib/server-pricing";
import { derivePricingFacts } from "../../lib/pricing-facts";
import { getDraftingHref } from "../../lib/drafting-url";
import { MarketingSection } from "../../components/marketing/primitives";
import { FaqAccordion } from "../../components/marketing/FaqAccordion";
import { buildHomeFaqs } from "../../components/marketing/faq-content";
import { MarketingHeading } from "../../components/marketing/typography";
import { buildFaqPriceSentence } from "../../lib/pricing-copy";
import { Link } from "../../i18n/navigation";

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
  const root = await getTranslations({ locale });
  // Existing answers only; the cost answer carries the derived tariff, or
  // stays as it is when no trusted snapshot exists.
  const priceSentence = buildFaqPriceSentence(locale, pricing, [
    "standard",
    "registered",
  ]);
  const faqs = [
    ...buildHomeFaqs((key) => root(key)).map((faq) =>
      faq.id === "priceCoverage" && priceSentence
        ? { ...faq, answer: `${faq.answer} ${priceSentence}` }
        : faq,
    ),
    {
      id: "signature",
      question: root("help.signatureTitle"),
      answer: root("help.signatureBody"),
    },
  ];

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
          buildFaqJsonLd(faqs),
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
        <MarketingSection spacing="tight">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,18rem)_1fr] lg:gap-10">
            <MarketingHeading
              as="h2"
              className="text-2xl font-semibold tracking-[-0.04em] sm:text-3xl"
            >
              {root("help.faqTitle")}
            </MarketingHeading>
            <FaqAccordion
              items={faqs.map((faq) =>
                faq.id === "signature"
                  ? {
                      ...faq,
                      after: (
                        <Link
                          href="/signature-requirements"
                          className="inline-flex min-h-11 items-center pb-2 text-sm font-semibold underline underline-offset-4"
                        >
                          {root("help.signatureLink")}
                        </Link>
                      ),
                    }
                  : faq,
              )}
            />
          </div>
        </MarketingSection>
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
