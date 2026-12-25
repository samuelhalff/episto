"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "../../i18n/navigation";
import { getDraftingHrefForPathname } from "../../lib/drafting-url";
import { isLandingLocale, LANDING_UI } from "../../lib/landing-ui";
import { Logo } from "../branding/Logo";
import { MenuTriggerButton } from "../layout/MenuTriggerButton";
import { LanguageMenuButton } from "./LanguageMenuButton";
import { languageOptionLabel, languageSwitchHref } from "./LanguageMenuTrigger";
import { MobileNavFallback } from "./MobileNavFallback";
import { routing } from "../../i18n/routing";
import { useNativeUntilHydrated } from "../../lib/use-native-until-hydrated";
import { MarketingBody } from "./typography";

// The mobile menu (Radix dialog, site menu, preference controls) loads on the
// first tap of the menu button, not with the page (marketing first-load JS).
const MobileNavSheet = dynamic(
  () => import("./MobileNavSheet").then((module) => module.MobileNavSheet),
  { ssr: false },
);

export function Header() {
  const t = useTranslations("marketing");
  const tc = useTranslations("common");
  const locale = useLocale();
  // On a template guide the CTA opens a draft seeded with that template.
  const pathname = usePathname();
  const draftHref = getDraftingHrefForPathname(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuRequested, setMenuRequested] = useState(false);
  const fallback = useNativeUntilHydrated();
  const localized = (href: string) => `/${locale}${href === "/" ? "" : href}`;

  return (
    <header
      role="banner"
      data-theme-chrome="marketing"
      className="sticky top-0 z-50 border-b border-[var(--app-border)] bg-[var(--app-bg)] transition-colors"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-4 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-w-0 items-center gap-2.5 transition-colors"
        >
          <Logo iconClassName="h-7 w-7" wordmarkClassName="truncate text-xl" />
        </Link>

        <MarketingBody
          as="nav"
          aria-label={t("nav.mainLabel")}
          className="hidden items-center gap-7 text-sm md:flex"
        >
          {/* Landing pages exist in de/fr/it-CH only; link only where they exist. */}
          {isLandingLocale(locale) ? (
            <Link
              href="/vorlagen"
              className="text-[var(--app-muted)] transition-colors hover:text-[var(--app-fg)]"
            >
              {LANDING_UI[locale].breadcrumbHub}
            </Link>
          ) : null}
          <Link
            href="/pricing"
            className="text-[var(--app-muted)] transition-colors hover:text-[var(--app-fg)]"
          >
            {t("nav.pricing")}
          </Link>
          <Link
            href="/help"
            className="text-[var(--app-muted)] transition-colors hover:text-[var(--app-fg)]"
          >
            {t("nav.help")}
          </Link>
        </MarketingBody>

        <div className="flex items-center gap-4">
          <div className="hidden md:block">
            <LanguageMenuButton compact />
          </div>
          <Link href={draftHref} className="btn-primary hidden px-4 py-2 md:inline-flex">
            {t("nav.writeLetter")}
          </Link>

          {fallback.native ? (
            <MobileNavFallback
              detailsRef={fallback.attach}
              onToggle={fallback.onToggle}
              openLabel={tc("openMenu")}
              menuLabel={t("nav.mobileMenuLabel")}
              primary={{ href: localized(draftHref), label: t("nav.writeLetter") }}
              links={[
                { href: localized("/"), label: tc("appName") },
                ...(isLandingLocale(locale)
                  ? [
                      {
                        href: localized("/vorlagen"),
                        label: LANDING_UI[locale].breadcrumbHub,
                      },
                    ]
                  : []),
                { href: localized("/pricing"), label: t("nav.pricing") },
                { href: localized("/help"), label: t("nav.help") },
              ]}
              languageLabel={tc("language")}
              languages={routing.locales.map((nextLocale) => ({
                href: languageSwitchHref(pathname, nextLocale),
                label: languageOptionLabel(pathname, nextLocale),
                hrefLang: nextLocale,
                current: nextLocale === locale,
              }))}
            />
          ) : (
            <MenuTriggerButton
              compact
              isOpen={menuOpen}
              className="md:hidden"
              onClick={() => {
                setMenuRequested(true);
                setMenuOpen((open) => !open);
              }}
              aria-label={menuOpen ? tc("closeMenu") : tc("openMenu")}
              aria-expanded={menuOpen}
            />
          )}
        </div>
      </div>

      {menuRequested ? (
        <MobileNavSheet
          open={menuOpen}
          onOpenChange={setMenuOpen}
          title={tc("appName")}
          description={t("nav.writeLetter")}
          closeLabel={tc("closeMenu")}
          menuLabel={t("nav.mobileMenuLabel")}
        />
      ) : null}
    </header>
  );
}
