import { useTranslations } from "next-intl";
import { ArrowRight } from "lucide-react";
import { getDraftingHref } from "../../lib/drafting-url";
import { LetterJourney } from "./LetterJourney";
import { MarketingActionLink } from "./primitives";

// The mailing is the moat: anyone can draft a letter; episto submits it to ePost,
// which prints and posts it, and Swiss Post delivers it. The home page shows
// that journey through the shared module so it never drifts from the other pages.
export function DispatchJourney() {
  const t = useTranslations("marketing");

  return (
    <LetterJourney
      action={
        // Act on it while the process is fresh, not only at the page end.
        <MarketingActionLink href={getDraftingHref()} className="w-full sm:w-auto sm:px-7">
          {t("homepage.hero.primaryCta")}
          <ArrowRight className="h-4 w-4" />
        </MarketingActionLink>
      }
    />
  );
}
