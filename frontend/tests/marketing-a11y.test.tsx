// @vitest-environment jsdom

import { readFileSync } from "node:fs";
import path from "node:path";
import type * as React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { PricingTiersSection } from "../src/components/marketing/PricingTiers";
import type {
  PricingProvider,
  PricingTier,
} from "../src/components/marketing/pricing-types";
import {
  collectClientGraph,
  MARKETING_ENTRIES,
  srcRoot,
} from "../test/helpers/marketing-graph";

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

/**
 * Component-level accessibility guards for the marketing routes (the classes
 * of defect axe reported on the built pages).
 */

// Light-mode text in these greys falls under 4.5:1 on the paper backgrounds
// (#71717a on #efe9dd is 3.99:1). Body text uses the --app-muted token.
// `dark:` / `placeholder:` / `hover:` variants are not matched.
const LOW_CONTRAST_TEXT =
  /(?:^|[\s"'`{(])text-(?:zinc|neutral|stone|gray)-(?:300|400|500)(?:\/\d+)?(?=[\s"'`)}]|$)/;

describe("marketing accessibility", () => {
  it("uses no light-mode grey text below 4.5:1 on paper in marketing modules", () => {
    const { allModules } = collectClientGraph(MARKETING_ENTRIES);
    const offenders: string[] = [];
    for (const module of allModules) {
      const lines = readFileSync(path.join(srcRoot, module), "utf8").split("\n");
      lines.forEach((line, index) => {
        if (LOW_CONTRAST_TEXT.test(line)) offenders.push(`${module}:${index + 1}`);
      });
    }
    expect(offenders).toEqual([]);
  });

  it("renders the pricing tariff as valid dl > div > (dt, dd) groups", () => {
    const tier = { displayPrice: "CHF 4.55" } as unknown as PricingTier;
    const provider = {
      pageCountExamples: {
        standard: [
          { pageCount: 1, totalDisplayPrice: "CHF 4.55", totalCents: 455 },
          { pageCount: 2, totalDisplayPrice: "CHF 4.75", totalCents: 475 },
        ],
        registered: [
          { pageCount: 1, totalDisplayPrice: "CHF 9.15", totalCents: 915 },
          { pageCount: 2, totalDisplayPrice: "CHF 9.30", totalCents: 930 },
        ],
      },
    } as unknown as PricingProvider;
    const markup = renderToStaticMarkup(
      <PricingTiersSection
        loading={false}
        provider={provider}
        registered={tier}
        standard={tier}
        showMissingPricingNotice={false}
        showPriceSections
        t={(key) => key}
      />,
    );
    const document = new DOMParser().parseFromString(markup, "text/html");
    const lists = [...document.querySelectorAll("dl")];
    expect(lists.length).toBeGreaterThan(0);
    for (const list of lists) {
      for (const group of list.children) {
        expect(["DIV", "DT", "DD"]).toContain(group.tagName);
        if (group.tagName !== "DIV") continue;
        const tags = [...group.children].map((child) => child.tagName);
        expect(
          tags.every((tag) => tag === "DT" || tag === "DD"),
          tags.join(","),
        ).toBe(true);
        expect(tags).toContain("DT");
        expect(tags).toContain("DD");
      }
    }
  });
});
