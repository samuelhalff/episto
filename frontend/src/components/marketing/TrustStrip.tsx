import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { MarketingBody } from "./typography";

// The homepage's one reassurance group (it used to be repeated as a checklist in
// the hero). "No post office, printer or stamps" is left to the hero, which
// already says it; the exact total comes from the former hero checklist.
const trustItems = [
  "homepage.trustStrip.noAccount",
  "homepage.hero.proof.exactTotal",
  "homepage.trustStrip.privacy",
  "homepage.trustStrip.encryption",
] as const;

export function TrustStrip() {
  const t = useTranslations("marketing");

  return (
    <section className="hairline border-y bg-[var(--app-surface-muted)]/60">
      <div className="mx-auto flex max-w-7xl flex-col gap-2.5 px-4 py-4 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-2 sm:px-6">
        {trustItems.map((key) => (
          <div key={key} className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--action-primary-bg)]"
            />
            <MarketingBody as="span" className="text-sm">
              {key === "homepage.trustStrip.privacy" ? (
                <Link href="/privacy#retention" className="underline underline-offset-4">
                  {t(key)}
                </Link>
              ) : key === "homepage.trustStrip.encryption" ? (
                <Link
                  href="/help#privacyRetention"
                  className="underline underline-offset-4"
                >
                  {t(key)}
                </Link>
              ) : (
                t(key)
              )}
            </MarketingBody>
          </div>
        ))}
      </div>
    </section>
  );
}
