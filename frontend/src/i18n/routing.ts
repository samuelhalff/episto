import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["de-CH", "fr-CH", "it-CH", "en-CH"],
  defaultLocale: "de-CH",
});

export type Locale = (typeof routing.locales)[number];

/** Canonicalize common short language URLs, without changing valid routes. */
export function canonicalLocalePath(pathname: string): string | null {
  const match = /^\/(de|fr|it|en)(?=\/|$)/i.exec(pathname);
  const language = match?.[1];
  if (!language) return null;
  return `/${language.toLowerCase()}-CH${pathname.slice(language.length + 1)}`;
}
