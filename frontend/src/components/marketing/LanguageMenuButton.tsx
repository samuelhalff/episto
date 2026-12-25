"use client";

import React, { useCallback, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { routing } from "../../i18n/routing";
import { LanguageMenuTrigger } from "./LanguageMenuTrigger";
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
 * JavaScript (ci/check-marketing-bundle.mjs). Before hydration the button does
 * nothing (no click is captured or replayed).
 */
export function LanguageMenuButton({
  compact = false,
  className,
}: {
  compact?: boolean;
  className?: string | undefined;
}) {
  const locale = useLocale();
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
