import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { srcRoot } from "../test/helpers/marketing-graph";

/**
 * Links on the legal and help pages are 14 px body text on the paper
 * background (--app-bg): they need 4.5:1 (WCAG 1.4.3). axe flagged amber-700
 * at 4.48:1 on /signature-requirements.
 */

// Tailwind v3 default palette, light-mode text colours a legal link may use.
const TEXT_COLOURS: Record<string, string> = {
  "amber-600": "#d97706",
  "amber-700": "#b45309",
  "amber-800": "#92400e",
  "amber-900": "#78350f",
};

function luminance(hex: string) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * (r ?? 0) + 0.7152 * (g ?? 0) + 0.0722 * (b ?? 0);
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return ((hi ?? 0) + 0.05) / ((lo ?? 0) + 0.05);
}

describe("legal link contrast", () => {
  it("meets 4.5:1 on the paper background in light mode", () => {
    const css = readFileSync(path.join(srcRoot, "app/globals.css"), "utf8");
    const paper = /--app-bg:\s*(#[0-9a-fA-F]{6})/.exec(css)?.[1];
    expect(paper).toBeTruthy();
    const legal = readFileSync(
      path.join(srcRoot, "components/marketing/LegalContent.tsx"),
      "utf8",
    );
    const classes = /LEGAL_LINK_CLASS_NAME =\s*"([^"]+)"/.exec(legal)?.[1] ?? "";
    const token = /(?:^|\s)text-(amber-\d{3})(?:\s|$)/.exec(classes)?.[1];
    const colour = token ? TEXT_COLOURS[token] : undefined;
    expect(colour, `unknown legal link colour ${token}`).toBeTruthy();
    expect(contrast(colour ?? "#000000", paper ?? "#ffffff")).toBeGreaterThanOrEqual(4.5);
  });

  it("would have caught amber-700 (sanity check of the formula)", () => {
    expect(contrast("#b45309", "#f5f2ea")).toBeLessThan(4.5);
  });
});
