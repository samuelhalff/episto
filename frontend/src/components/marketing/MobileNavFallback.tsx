import React from "react";
import { getAppButtonClassName } from "../ui/app-button";
import { MenuTriggerIcon } from "../layout/MenuTriggerButton";

export interface MobileNavFallbackLink {
  href: string;
  label: string;
  hrefLang?: string;
  current?: boolean;
}

/**
 * Mobile menu before hydration: a native `<details>` with plain links, rendered
 * by the server (React starts after the first paint, lib/defer-boot.ts). The
 * header swaps it for the React sheet (MobileNavSheet) once hydrated and closed
 * (useNativeUntilHydrated). Nothing is captured or replayed.
 */
export function MobileNavFallback({
  detailsRef: attach,
  onToggle,
  openLabel,
  menuLabel,
  primary,
  links,
  languageLabel,
  languages,
}: {
  detailsRef: React.Ref<HTMLDetailsElement>;
  onToggle: (event: React.SyntheticEvent<HTMLDetailsElement>) => void;
  openLabel: string;
  menuLabel: string;
  primary: MobileNavFallbackLink;
  links: MobileNavFallbackLink[];
  languageLabel: string;
  languages: MobileNavFallbackLink[];
}) {
  const linkClassName =
    "flex min-h-11 items-center rounded-2xl px-3 text-sm font-medium text-[var(--app-fg)] hover:bg-[var(--app-surface-soft)]";

  return (
    <details
      ref={attach}
      onToggle={onToggle}
      className="relative md:hidden"
      data-native-menu="site"
    >
      <summary
        aria-label={openLabel}
        className={getAppButtonClassName({
          variant: "secondary",
          size: "icon",
          className:
            "menu-trigger-button app-toolbar-button h-11 w-11 shrink-0 cursor-pointer list-none rounded-2xl p-0 shadow-none [&::-webkit-details-marker]:hidden",
        })}
      >
        <MenuTriggerIcon />
      </summary>
      <div className="menu-popover absolute right-0 top-full z-[220] mt-3 w-[min(20rem,calc(100vw-2rem))] space-y-3 rounded-3xl bg-[var(--app-surface-strong)] p-3 ring-1 ring-[var(--app-border-strong)]">
        <a
          href={primary.href}
          className={getAppButtonClassName({ variant: "primary", fullWidth: true })}
        >
          {primary.label}
        </a>
        <nav aria-label={menuLabel}>
          <ul>
            {links.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={linkClassName}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <ul
          aria-label={languageLabel}
          className="flex flex-wrap gap-1 border-t border-[var(--app-border)] pt-3"
        >
          {languages.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                hrefLang={link.hrefLang}
                lang={link.hrefLang}
                aria-current={link.current ? "true" : undefined}
                className={linkClassName}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </details>
  );
}
