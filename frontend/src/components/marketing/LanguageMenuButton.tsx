"use client";

import React, { useCallback, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { usePathname } from "../../i18n/navigation";
import { routing } from "../../i18n/routing";
import { useNativeUntilHydrated } from "../../lib/use-native-until-hydrated";
import {
  getLocaleName,
  getMenuTriggerClassName,
  LanguageMenuTrigger,
  LanguageTriggerContent,
  languageSwitchHref,
  languageTriggerLabel,
} from "./LanguageMenuTrigger";
import type { LanguageSwitcher as LanguageSwitcherType } from "./LanguageSwitcher";

type LanguageSwitcherComponent = typeof LanguageSwitcherType;

let menuModule: Promise<{ LanguageSwitcher: LanguageSwitcherComponent }> | null = null;

/** The menu (Radix dropdown and its positioning code) is fetched once, on demand. */
function loadMenu() {
  menuModule ??= import("./LanguageSwitcher");
  return menuModule;
}

/**
 * Language menu of the marketing header and footer. The page ships only the
 * trigger; the Radix dropdown loads on the first hover, focus or click and
 * then opens. Keeps the dropdown code out of the marketing first-load
 * JavaScript (ci/check-marketing-bundle.mjs).
 *
 * Before hydration (React starts after the first paint, lib/defer-boot.ts) the
 * server renders a native `<details>` with plain links to the same page in each
 * language, so the control works at once; nothing is captured or replayed.
 */
export function LanguageMenuButton({
  compact = false,
  className,
  placement = "below",
  originGuide,
}: {
  compact?: boolean;
  className?: string | undefined;
  /** Where the native fallback list opens (the footer opens it upwards). */
  placement?: "below" | "above";
  originGuide?: string | undefined;
}) {
  const locale = useLocale();
  const pathname = usePathname();
  const {
    native: nativeFallback,
    attach: attachFallback,
    onToggle: onFallbackToggle,
  } = useNativeUntilHydrated();
  const t = useTranslations("common");
  const [Menu, setMenu] = useState<LanguageSwitcherComponent | null>(null);
  const currentLocale =
    routing.locales.find((candidate) => candidate === locale) ?? routing.defaultLocale;

  const prefetch = useCallback(() => {
    void loadMenu().catch(() => {
      menuModule = null;
    });
  }, []);

  const open = useCallback(() => {
    loadMenu()
      .then((module) => setMenu(() => module.LanguageSwitcher))
      .catch(() => {
        menuModule = null;
      });
  }, []);

  if (nativeFallback) {
    const label = languageTriggerLabel(currentLocale, t("language"), compact);
    return (
      <details
        ref={attachFallback}
        onToggle={onFallbackToggle}
        className={`group/lang relative ${compact ? "" : "w-full sm:w-auto"}`}
        data-native-menu="language"
      >
        <summary
          aria-label={label}
          className={`${getMenuTriggerClassName(compact)} cursor-pointer list-none [&::-webkit-details-marker]:hidden ${className ?? ""}`}
        >
          <LanguageTriggerContent locale={currentLocale} compact={compact} />
        </summary>
        <ul
          aria-label={t("language")}
          className={`menu-popover absolute right-0 z-[220] min-w-[220px] rounded-3xl bg-[var(--app-surface-strong)] p-2 ring-1 ring-[var(--app-border-strong)] ${placement === "above" ? "bottom-full mb-3" : "top-full mt-3"}`}
        >
          {routing.locales.map((nextLocale) => (
            <li key={nextLocale}>
              <a
                href={languageSwitchHref(pathname, nextLocale, originGuide)}
                hrefLang={nextLocale}
                lang={nextLocale}
                aria-current={nextLocale === currentLocale ? "true" : undefined}
                className="flex min-h-11 items-center rounded-2xl px-3 text-sm text-[var(--app-fg)] hover:bg-[var(--app-surface-soft)]"
              >
                {getLocaleName(nextLocale)}
              </a>
            </li>
          ))}
        </ul>
      </details>
    );
  }

  if (Menu) {
    return <Menu variant="menu" compact={compact} className={className} defaultOpen />;
  }

  return (
    <LanguageMenuTrigger
      locale={currentLocale}
      languageLabel={t("language")}
      compact={compact}
      className={className}
      aria-haspopup="menu"
      aria-expanded={false}
      onPointerEnter={prefetch}
      onFocus={prefetch}
      onClick={open}
    />
  );
}
