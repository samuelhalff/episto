import React from "react";
import { getDraftingHref, getTemplateSlugFromPathname } from "../../lib/drafting-url";
import { getLandingPageType, isSelfSendSlug } from "../../lib/landing-routes";
import { ChevronDown, Globe } from "lucide-react";

/**
 * Trigger of the language menu, shared by the full menu (LanguageSwitcher,
 * Radix dropdown) and the lightweight marketing button (LanguageMenuButton)
 * that loads that menu on first use, so both look and read the same.
 */

export const LOCALE_LABELS: Readonly<Record<string, { code: string; name: string }>> = {
  "de-CH": { code: "DE", name: "Deutsch" },
  "fr-CH": { code: "FR", name: "Français" },
  "it-CH": { code: "IT", name: "Italiano" },
  "en-CH": { code: "EN", name: "English" },
};

export function getLocaleCode(value: string) {
  return LOCALE_LABELS[value]?.code ?? value.split("-")[0]?.toUpperCase() ?? value;
}

export function getLocaleName(value: string) {
  return LOCALE_LABELS[value]?.name ?? value;
}

/**
 * Path (without locale prefix) to open in `nextLocale`. The /vorlagen landing
 * guides have no English translation. Offer the corresponding draft or
 * signature guidance explicitly in both the native and hydrated menus.
 */
export function languageSwitchTarget(pathname: string, nextLocale: string) {
  if (nextLocale !== "en-CH") return pathname;
  const slug = getTemplateSlugFromPathname(pathname);
  if (slug && getLandingPageType(slug)) {
    return isSelfSendSlug(slug) ? "/signature-requirements" : getDraftingHref(slug);
  }
  return pathname === "/vorlagen" || pathname.startsWith("/vorlagen/") ? "/" : pathname;
}

export function languageOptionLabel(pathname: string, nextLocale: string) {
  const name = getLocaleName(nextLocale);
  const target = languageSwitchTarget(pathname, nextLocale);
  if (target === pathname) return name;
  if (target === "/signature-requirements") return `${name} (signature guide)`;
  return target === "/" ? `${name} (homepage)` : `${name} (start draft)`;
}

/** Plain href of the same page in `nextLocale` (works without JavaScript). */
export function languageSwitchHref(pathname: string, nextLocale: string) {
  const target = languageSwitchTarget(pathname, nextLocale);
  return `/${nextLocale}${target === "/" ? "" : target}`;
}

function cx(...classNames: Array<string | false | null | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

export function getMenuTriggerClassName(compact: boolean) {
  return compact
    ? "app-toolbar-button inline-flex min-h-11 items-center gap-2 rounded-2xl px-3.5 py-0 text-sm font-semibold shadow-none"
    : "group app-list-item inline-flex min-h-12 min-w-[10.5rem] max-w-full items-center justify-between gap-3 rounded-full px-4 py-3 text-sm font-semibold text-[var(--app-muted-strong)] shadow-none transition-all duration-300 hover:-translate-y-0.5 hover:text-[var(--app-fg)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/60";
}

export interface LanguageMenuTriggerProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "children"
> {
  locale: string;
  languageLabel: string;
  compact?: boolean | undefined;
  open?: boolean | undefined;
}

export const LanguageMenuTrigger = React.forwardRef<
  HTMLButtonElement,
  LanguageMenuTriggerProps
>(function LanguageMenuTrigger(
  { locale, languageLabel, compact = false, open = false, className, ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type="button"
      aria-label={languageTriggerLabel(locale, languageLabel, compact)}
      className={cx(getMenuTriggerClassName(compact), className)}
      {...props}
    >
      <LanguageTriggerContent locale={locale} compact={compact} open={open} />
    </button>
  );
});

/**
 * The accessible name must contain the visible text (WCAG 2.5.3): the compact
 * trigger shows only the code, so it leads the name.
 */
export function languageTriggerLabel(
  locale: string,
  languageLabel: string,
  compact: boolean,
) {
  const activeLabel = getLocaleCode(locale);
  const activeLocaleName = getLocaleName(locale);
  return compact
    ? `${activeLabel}, ${languageLabel}: ${activeLocaleName}`
    : `${languageLabel}, ${activeLocaleName}`;
}

export function LanguageTriggerContent({
  locale,
  compact,
  open = false,
}: {
  locale: string;
  compact: boolean;
  open?: boolean;
}) {
  return (
    <>
      <Globe className="h-4 w-4 shrink-0" />
      <span
        className={
          compact
            ? "text-sm font-medium"
            : "min-w-0 flex-1 truncate text-left text-sm font-semibold"
        }
      >
        {compact ? getLocaleCode(locale) : getLocaleName(locale)}
      </span>
      <ChevronDown
        className={`h-4 w-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`}
      />
    </>
  );
}
