// @vitest-environment jsdom

import { readFileSync } from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { srcRoot } from "../test/helpers/marketing-graph";

/**
 * Guards for the homepage and shared visual details flagged by the reviews:
 * one reassurance group, a drafting action right after the journey, an
 * accessible and enlargeable letter specimen, no truncated footer controls, a
 * closing price aligned with its band and a copyright year that cannot go stale.
 */

vi.mock("next-intl", () => ({
  useLocale: () => "de-CH",
  useTranslations: () => (key: string) => key,
}));

vi.mock("../src/i18n/navigation", () => ({
  Link: ({ href, children, ...props }: { href: string; children: React.ReactNode }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

import type * as React from "react";
import { DispatchJourney } from "../src/components/marketing/DispatchJourney";
import {
  HERO_WEBP_WIDTHS,
  LetterSpecimen,
} from "../src/components/marketing/LetterSpecimen";
import { TrustStrip } from "../src/components/marketing/TrustStrip";
import { routing } from "../src/i18n/routing";

const read = (file: string) => readFileSync(path.join(srcRoot, file), "utf8");
const frontendRoot = path.resolve(srcRoot, "..");

describe("homepage and visual details", () => {
  it("states each reassurance once: the hero carries no second checklist", () => {
    expect(read("components/marketing/HomepageHero.tsx")).not.toContain(
      "homepage.hero.proof",
    );
    const strip = renderToStaticMarkup(<TrustStrip />);
    const items = strip.match(/homepage\.[a-zA-Z.]+/g) ?? [];
    expect(new Set(items).size).toBe(items.length);
    expect(items).not.toContain("homepage.trustStrip.postal");
  });

  it("offers the drafting action directly after the journey", () => {
    const markup = renderToStaticMarkup(<DispatchJourney />);
    const listEnd = markup.lastIndexOf("</ol>");
    const cta = markup.indexOf('href="/draft/new"');
    expect(listEnd).toBeGreaterThan(-1);
    expect(cta).toBeGreaterThan(listEnd);
  });

  it("gives every specimen a text alternative, intrinsic size and an enlarge link", () => {
    const letterDetails = {
      "de-CH": ["24. Juli 2026", "ordentlich und fristgerecht"],
      "fr-CH": ["24 juillet 2026", "dans les délais ordinaires"],
      "it-CH": ["24 luglio 2026", "nei termini ordinari"],
      "en-CH": ["24 July 2026", "with ordinary notice"],
    };
    for (const locale of routing.locales) {
      const markup = renderToStaticMarkup(<LetterSpecimen locale={locale} />);
      const document = new DOMParser().parseFromString(markup, "text/html");
      const image = document.querySelector("img");
      expect(image?.getAttribute("aria-hidden"), locale).toBeNull();
      const alt = image?.getAttribute("alt");
      for (const detail of ["84-229-100", ...letterDetails[locale]]) {
        expect(alt, locale).toContain(detail);
      }
      expect(image?.getAttribute("width"), locale).toBeTruthy();
      expect(image?.getAttribute("height"), locale).toBeTruthy();
      expect(image?.closest("a")?.getAttribute("href"), locale).toBe(
        `/hero/letter-${locale}.png`,
      );
    }
  });

  it("serves the hero letter (mobile LCP) as small high-priority WebP renditions", () => {
    for (const locale of routing.locales) {
      const markup = renderToStaticMarkup(<LetterSpecimen locale={locale} />);
      const document = new DOMParser().parseFromString(markup, "text/html");
      const image = document.querySelector("img");
      expect(image?.getAttribute("fetchpriority"), locale).toBe("high");
      expect(image?.getAttribute("loading"), locale).toBeNull();
      const candidates = (image?.getAttribute("srcset") ?? "").split(",").map((part) => {
        const [url, descriptor] = part.trim().split(/\s+/);
        return { url: url ?? "", width: Number.parseInt(descriptor ?? "", 10) };
      });
      expect(
        candidates.map((c) => c.width),
        locale,
      ).toEqual([...HERO_WEBP_WIDTHS]);
      const pngWidth = Number(image?.getAttribute("width"));
      const pngHeight = Number(image?.getAttribute("height"));
      for (const { url, width } of [
        ...candidates,
        { url: image?.getAttribute("src") ?? "", width: 640 },
      ]) {
        const file = path.join(frontendRoot, "public", url);
        const bytes = readFileSync(file);
        // RIFF....WEBPVP8 : lossy WebP; frame size at bytes 26-29.
        expect(bytes.toString("ascii", 0, 4) + bytes.toString("ascii", 8, 16), url).toBe(
          "RIFFWEBPVP8 ",
        );
        const actualWidth = bytes.readUInt16LE(26) & 0x3fff;
        const actualHeight = bytes.readUInt16LE(28) & 0x3fff;
        expect(actualWidth, url).toBe(width);
        expect(Math.abs(actualHeight - (width * pngHeight) / pngWidth), url).toBeLessThan(
          1.5,
        );
        expect(bytes.length, url).toBeLessThan(40_000);
      }
    }
  });

  it("never truncates theme labels and keeps footer controls from shrinking", () => {
    const toggle = read("components/ui/app-toggle-group.tsx");
    const themeBranch = toggle.slice(
      toggle.indexOf('variant === "theme"'),
      toggle.indexOf("return (", toggle.indexOf("</ToggleGroup>")),
    );
    expect(themeBranch).not.toMatch(/\btruncate\b/);
    expect(read("components/marketing/Footer.tsx")).toMatch(
      /md:shrink-0">\s*<ThemeToggle/,
    );
  });

  it("keeps the closing price block aligned with the left-aligned band", () => {
    const home = read("app/[locale]/page.tsx");
    const band = home.slice(
      home.indexOf("<FinalCTABand"),
      home.indexOf("</MarketingSection>", home.indexOf("<FinalCTABand")),
    );
    expect(band).not.toMatch(/\bmx-auto\b|\btext-center\b/);
  });

  it("derives the footer copyright year instead of hard-coding it", () => {
    for (const locale of routing.locales) {
      const messages = JSON.parse(read(`messages/${locale}.json`)) as {
        marketing: { footer: { copyright: string } };
      };
      expect(messages.marketing.footer.copyright, locale).toContain("{year}");
      expect(messages.marketing.footer.copyright, locale).not.toMatch(/\b20\d\d\b/);
    }
  });
});
