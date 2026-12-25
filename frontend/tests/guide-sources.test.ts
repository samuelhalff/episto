import { describe, expect, it } from "vitest";
import { getLandingPages, LANDING_LOCALES } from "../src/lib/landing-content";
import {
  GUIDE_LEGAL_SOURCES,
  LEGAL_SOURCES_CHECKED_ON,
  getGuideLegalSources,
  type LawId,
} from "../src/lib/landing/legal-sources";

function strings(source: unknown): string[] {
  if (typeof source === "string") return [source];
  if (!source || typeof source !== "object") return [];
  return Object.values(source).flatMap(strings);
}

/** Abbreviations as cited in guide text, per language, mapped to the law id. */
const CITED_LAWS: Record<string, LawId> = {
  DEBA: "SchKG",
  HIA: "KVG",
  HIO: "KVV",
  HISA: "KVAG",
  ICA: "VVG",
  OR: "OR",
  CO: "OR",
  SchKG: "SchKG",
  LP: "SchKG",
  LEF: "SchKG",
  ZPO: "ZPO",
  CPC: "ZPO",
  KVG: "KVG",
  LAMal: "KVG",
  KVV: "KVV",
  OAMal: "KVV",
  KVAG: "KVAG",
  LSAMal: "KVAG",
  LVAMal: "KVAG",
  VVG: "VVG",
  LCA: "VVG",
};

const CITATION =
  /\b[Aa]rt\.\s*(\d+[a-z]?)(?:,?\s*(?:Abs\.|al\.|cpv\.|para\.)\s*\d+(?:bis)?)?(?:,?\s*lit\.\s*[a-z])?,?\s+(OR|CO|SchKG|LP|LEF|ZPO|CPC|KVG|LAMal|KVV|OAMal|KVAG|LSAMal|LVAMal|VVG|LCA|DEBA|HIA|HIO|HISA|ICA)\b/g;

describe("verifiable guidance", () => {
  it("lists a Fedlex source for every article a guide cites", () => {
    for (const locale of LANDING_LOCALES) {
      for (const page of getLandingPages(locale)) {
        const listed = new Set(
          (GUIDE_LEGAL_SOURCES[page.slug] ?? []).map(
            (ref) => `${ref.law} ${ref.article}`,
          ),
        );
        for (const text of strings(page)) {
          for (const match of text.matchAll(CITATION)) {
            const cited = `${CITED_LAWS[match[2]]} ${match[1]}`;
            expect(listed.has(cited), `${locale}/${page.slug} cites ${match[0]}`).toBe(
              true,
            );
          }
        }
      }
    }
  });

  it("only lists sources for existing guides, with well-formed Fedlex links", () => {
    const slugs = new Set(getLandingPages("de-CH").map((page) => page.slug));
    for (const slug of Object.keys(GUIDE_LEGAL_SOURCES)) {
      expect(slugs.has(slug), slug).toBe(true);
      for (const locale of LANDING_LOCALES) {
        for (const source of getGuideLegalSources(slug, locale)) {
          expect(source.href).toMatch(
            /^https:\/\/www\.fedlex\.admin\.ch\/eli\/cc\/[\d_/]+\/(de|fr|it)#art_\d+(_[a-z]+)?$/,
          );
          expect(source.label).toMatch(/^[Aa]rt\. \d+[a-z]? \S+$/);
        }
      }
    }
  });

  it("states a real check date that is not in the future", () => {
    expect(LEGAL_SOURCES_CHECKED_ON).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    const checked = new Date(`${LEGAL_SOURCES_CHECKED_ON}T00:00:00Z`);
    expect(Number.isNaN(checked.getTime())).toBe(false);
    expect(checked.getTime()).toBeLessThanOrEqual(Date.now());
  });

  it("keeps the corrected legal statements", () => {
    const de = Object.fromEntries(
      getLandingPages("de-CH").map((page) => [page.slug, page]),
    );
    // SchKG 31 + ZPO 143: handing the objection to Swiss Post by the last day suffices.
    expect(JSON.stringify(de["rechtsvorschlag-erheben"])).toMatch(/Art\. 143 ZPO/);
    // OR 330a: a full certificate is the default; the short one only on request.
    expect(JSON.stringify(de["arbeitszeugnis-korrigieren"])).toMatch(
      /auf Ihren Wunsch beschränkt es sich auf Art und Dauer/,
    );
    // OR 266l + OR 14: written form and what a printed signature is.
    expect(JSON.stringify(de["wohnung-kuendigen"])).toMatch(/Art\. 14 OR/);
  });
});
