import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import {
  getDraftingHref,
  getDraftingHrefForPathname,
  getTemplateSlugFromPathname,
} from "../src/lib/drafting-url";
import {
  LANDING_SLUGS,
  SELF_SEND_SLUGS,
  SERVICE_GUIDE_SLUGS,
} from "../src/lib/landing-routes";
import { srcRoot } from "../test/helpers/marketing-graph";

function listSources(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    if (statSync(full).isDirectory()) return listSources(full);
    return /\.(ts|tsx)$/.test(name) ? [full] : [];
  });
}

describe("template-aware drafting URL", () => {
  it("seeds drafting templates and leaves service guides and other pages blank", () => {
    expect(getDraftingHref()).toBe("/draft/new");
    expect(getDraftingHref("abo-kuendigen")).toBe("/draft/new?template=abo-kuendigen");
    // A residential lease termination sent through episto is void: its guide
    // never seeds the send flow (OR 266l/266o).
    expect(getDraftingHref("wohnung-kuendigen")).toBe("/draft/new");
    for (const slug of SERVICE_GUIDE_SLUGS)
      expect(getDraftingHref(slug)).toBe(
        slug === "einschreiben-online" ? "/draft/new?delivery=registered" : "/draft/new",
      );
    expect(getDraftingHref("not-a-template")).toBe("/draft/new");
    for (const slug of LANDING_SLUGS) {
      const unseeded = [...SERVICE_GUIDE_SLUGS, ...SELF_SEND_SLUGS] as readonly string[];
      expect(getDraftingHref(slug).includes(`template=${slug}`)).toBe(
        !unseeded.includes(slug),
      );
    }
  });

  it("derives the template from the locale-less pathname the header sees", () => {
    expect(getTemplateSlugFromPathname("/vorlagen/abo-kuendigen")).toBe("abo-kuendigen");
    expect(getTemplateSlugFromPathname("/vorlagen/abo-kuendigen/")).toBe("abo-kuendigen");
    expect(getTemplateSlugFromPathname("/vorlagen")).toBeNull();
    expect(getTemplateSlugFromPathname("/pricing")).toBeNull();
    expect(getDraftingHrefForPathname("/vorlagen/abo-kuendigen")).toBe(
      "/draft/new?template=abo-kuendigen",
    );
    expect(getDraftingHrefForPathname("/vorlagen/einschreiben-online")).toBe(
      "/draft/new?delivery=registered",
    );
  });

  it("is the only place that builds a seeded drafting URL", () => {
    const builder = path.join(srcRoot, "lib/drafting-url.ts");
    const offenders = listSources(srcRoot)
      .filter((file) => file !== builder)
      .filter((file) => /draft\/new\?template=/.test(readFileSync(file, "utf8")))
      .map((file) => path.relative(srcRoot, file));
    expect(offenders).toEqual([]);
  });

  it("routes the header, mobile menu, hub and guide CTAs through the builder", () => {
    for (const file of [
      "components/marketing/Header.tsx",
      "components/layout/SiteMenuPanel.tsx",
      "app/[locale]/vorlagen/page.tsx",
      "app/[locale]/vorlagen/[slug]/page.tsx",
    ]) {
      const source = readFileSync(path.join(srcRoot, file), "utf8");
      expect(source, file).toMatch(/getDraftingHref(ForPathname)?\(/);
      expect(source, file).not.toMatch(/["'`]\/draft\/new/);
    }
  });
});
