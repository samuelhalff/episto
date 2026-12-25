import type { LandingLocale } from "@/lib/landing-routes";
import {
  formatCheckedOn,
  getGuideLegalSources,
  LEGAL_SOURCES_CHECKED_ON,
} from "@/lib/landing/legal-sources";

// Only the previews with a deadline need an adjacent source. Keep the external
// link separate from the main guide link for keyboard and screen reader users.
export function GuideDeadlineSource({
  slug,
  locale,
}: {
  slug: string;
  locale: LandingLocale;
}) {
  if (slug !== "krankenkasse-kuendigen" && slug !== "rechtsvorschlag-erheben")
    return null;
  const source = getGuideLegalSources(slug, locale)[0];
  if (!source) return null;
  return (
    <p className="-mt-2 hidden pb-3 text-xs text-[var(--app-muted-strong)] sm:block">
      <a href={source.href} className="underline underline-offset-4">
        Fedlex · {source.label}
        {locale === "en-CH" ? " (DE)" : ""}
      </a>
      {" · "}
      <time dateTime={LEGAL_SOURCES_CHECKED_ON}>{formatCheckedOn()}</time>
    </p>
  );
}
