import { Link } from "@/i18n/navigation";
import { useTranslations } from "next-intl";
import { EditorialHeader, MarketingSection } from "./primitives";
import { MarketingBody, MarketingHeading } from "./typography";

const useCaseKeys = ["cancellation", "reminder", "complaint", "authority"] as const;

const guideSlugs = {
  cancellation: "abo-kuendigen",
  reminder: "mahnung-schreiben",
  complaint: "beschwerde-schreiben",
  authority: "brief-an-behoerde",
} as const;

export function UseCaseGrid() {
  const t = useTranslations("marketing");

  return (
    <MarketingSection contentClassName="max-w-6xl" spacing="tight">
      <EditorialHeader
        eyebrow={t("homepage.useCases.eyebrow")}
        title={t("homepage.useCases.title")}
        intro={t("homepage.useCases.intro")}
      />

      <dl className="mt-6 grid gap-x-16 sm:grid-cols-2">
        {useCaseKeys.map((key) => (
          <div key={key} className="hairline border-t py-3">
            <MarketingHeading
              as="dt"
              className="text-lg font-semibold tracking-[-0.02em] sm:text-xl"
            >
              <Link
                href={`/vorlagen/${guideSlugs[key]}`}
                className="inline-flex items-center gap-2 underline underline-offset-4 hover:no-underline"
              >
                {t(`homepage.useCases.${key}.title`)}
                <span aria-hidden="true">→</span>
              </Link>
            </MarketingHeading>
            <MarketingBody
              as="dd"
              className="mt-1 max-w-md text-sm leading-6 sm:text-[15px] sm:leading-7"
            >
              {t(`homepage.useCases.${key}.description`)}
            </MarketingBody>
          </div>
        ))}
      </dl>
    </MarketingSection>
  );
}
