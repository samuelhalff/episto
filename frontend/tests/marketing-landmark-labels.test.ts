import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { srcRoot } from "../test/helpers/marketing-graph";

/**
 * Landmark and dialog names of the marketing header, mobile menu and footer
 * come from the messages of each locale (screen readers announce them), never
 * from English literals in the components.
 */

const LOCALES = ["de-CH", "fr-CH", "it-CH", "en-CH"] as const;
const KEYS = [
  ["nav", "mainLabel"],
  ["nav", "mobileMenuLabel"],
  ["footer", "navLabel"],
] as const;

type Marketing = Record<string, Record<string, string>>;
const marketing = (locale: string) =>
  (
    JSON.parse(readFileSync(path.join(srcRoot, `messages/${locale}.json`), "utf8")) as {
      marketing: Marketing;
    }
  ).marketing;

describe("marketing landmark labels", () => {
  it("are translated in every locale", () => {
    for (const [group, key] of KEYS) {
      const values = LOCALES.map((locale) => marketing(locale)[group]?.[key] ?? "");
      for (const value of values) expect(value.trim(), `${group}.${key}`).not.toBe("");
      // de, fr and it differ from each other and from English.
      expect(new Set(values).size, `${group}.${key}`).toBe(LOCALES.length);
    }
  });

  it("are read from messages by the header, mobile menu and footer", () => {
    const files = [
      "components/marketing/Header.tsx",
      "components/marketing/MobileNavSheet.tsx",
      "components/marketing/Footer.tsx",
    ];
    for (const file of files) {
      const source = readFileSync(path.join(srcRoot, file), "utf8");
      expect(source, file).not.toMatch(/aria-label="[^"]*[A-Za-z]{3,}[^"]*"/);
    }
    const header = readFileSync(path.join(srcRoot, files[0]), "utf8");
    expect(header).toContain('aria-label={t("nav.mainLabel")}');
    expect(header).toContain('menuLabel={t("nav.mobileMenuLabel")}');
    const sheet = readFileSync(path.join(srcRoot, files[1]), "utf8");
    expect(sheet).toContain("aria-label={menuLabel}");
    expect(sheet).toContain("navAriaLabel={menuLabel}");
    expect(readFileSync(path.join(srcRoot, files[2]), "utf8")).toContain(
      'aria-label={t("footer.navLabel")}',
    );
  });
});
