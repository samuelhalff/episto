"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useSearchParams } from "next/navigation";
import { AppToggleGroup } from "../ui/app-toggle-group";
import { usePathname, useRouter } from "../../i18n/navigation";
import { routing } from "../../i18n/routing";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItemIndicator,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import {
  MarketingBody,
  MarketingMeta,
  getMarketingBodyToneClassName,
} from "./typography";
import { getLocaleCode, getLocaleName, LanguageMenuTrigger } from "./LanguageMenuTrigger";

function cx(...classNames: Array<string | false | null | undefined>) {
  return classNames.filter(Boolean).join(" ");
}

type AppLocale = (typeof routing.locales)[number];

function buildLocalizedRoute(pathname: string, searchParams: URLSearchParams) {
  const search = searchParams.toString();
  const hash = typeof window === "undefined" ? "" : window.location.hash;

  return `${pathname}${search ? `?${search}` : ""}${hash}`;
}

interface LanguageSwitcherProps {
  variant?: "segmented" | "menu";
  compact?: boolean | undefined;
  className?: string | undefined;
  /** Menu variant only: open on mount (LanguageMenuButton loads it on a click). */
  defaultOpen?: boolean | undefined;
}

interface SharedLanguageSwitcherProps {
  locale: AppLocale;
  languageLabel: string;
  onSelect: (locale: AppLocale) => void;
  className?: string | undefined;
}

function MenuLanguageSwitcher({
  locale,
  languageLabel,
  onSelect,
  compact = false,
  className,
  defaultOpen = false,
}: SharedLanguageSwitcherProps & Pick<LanguageSwitcherProps, "compact" | "defaultOpen">) {
  const [open, setOpen] = useState(defaultOpen);

  function handleSelect(nextLocale: string) {
    setOpen(false);

    if (nextLocale === locale) {
      return;
    }

    onSelect(nextLocale as AppLocale);
  }

  return (
    <DropdownMenu modal={false} open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <LanguageMenuTrigger
          locale={locale}
          languageLabel={languageLabel}
          compact={compact}
          open={open}
          className={className}
        />
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[220px]" align="end">
        <DropdownMenuRadioGroup value={locale} onValueChange={handleSelect}>
          {routing.locales.map((nextLocale) => {
            const isActive = nextLocale === locale;

            return (
              <DropdownMenuRadioItem
                key={nextLocale}
                value={nextLocale}
                className={cx(
                  "group",
                  isActive ? undefined : getMarketingBodyToneClassName("default"),
                  !isActive && "dark:hover:text-zinc-50",
                )}
              >
                <MarketingBody as="span" tone="inherit">
                  {getLocaleName(nextLocale)}
                </MarketingBody>
                <span className="ml-auto flex items-center gap-2 pl-4">
                  <MarketingMeta
                    as="span"
                    tone={isActive ? "accent" : "default"}
                    className="text-xs"
                  >
                    {getLocaleCode(nextLocale)}
                  </MarketingMeta>
                  <DropdownMenuItemIndicator>
                    <Check className="h-3.5 w-3.5" />
                  </DropdownMenuItemIndicator>
                </span>
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function SegmentedLanguageSwitcher({
  locale,
  onSelect,
  languageLabel,
  className,
}: SharedLanguageSwitcherProps) {
  const options = routing.locales.map((nextLocale) => ({
    value: nextLocale,
    label: getLocaleCode(nextLocale),
    ariaLabel: getLocaleCode(nextLocale),
  }));

  return (
    <AppToggleGroup
      ariaLabel={languageLabel}
      options={options}
      variant="segmented"
      value={locale}
      onChange={onSelect}
      className={className}
    />
  );
}

export function LanguageSwitcher({
  variant = "segmented",
  compact = false,
  className,
  defaultOpen,
}: LanguageSwitcherProps) {
  const locale = useLocale();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();
  const t = useTranslations("common");
  const currentLocale =
    routing.locales.find((candidate) => candidate === locale) ?? routing.defaultLocale;

  function handleSelect(nextLocale: AppLocale) {
    if (nextLocale === currentLocale) {
      return;
    }

    // The /vorlagen landing pages exist in de/fr/it-CH but not en-CH. Switching
    // to a locale without them would 404, so fall back to that locale's home.
    const landingPath = pathname === "/vorlagen" || pathname.startsWith("/vorlagen/");
    const target =
      landingPath && nextLocale === "en-CH"
        ? "/"
        : buildLocalizedRoute(pathname, searchParams);

    router.replace(target, { locale: nextLocale });
  }

  if (variant === "menu") {
    return (
      <MenuLanguageSwitcher
        locale={currentLocale}
        languageLabel={t("language")}
        onSelect={handleSelect}
        compact={compact}
        className={className}
        defaultOpen={defaultOpen}
      />
    );
  }

  return (
    <SegmentedLanguageSwitcher
      locale={currentLocale}
      languageLabel={t("language")}
      onSelect={handleSelect}
      className={className}
    />
  );
}
