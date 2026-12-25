import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import deCH from "../src/messages/de-CH.json";
import enCH from "../src/messages/en-CH.json";
import frCH from "../src/messages/fr-CH.json";
import itCH from "../src/messages/it-CH.json";
import { buildHelpFaqs, buildPricingFaqs } from "../src/components/marketing/faq-content";
import { getLandingPages, LANDING_LOCALES } from "../src/lib/landing-content";
import { buildLlmsTxt } from "../src/lib/llms-txt";
import {
  GUIDE_LEGAL_SOURCES,
  LEGAL_SOURCES_CHECKED_ON,
  getGuideLegalSources,
  mentionsSignature,
  type LawId,
} from "../src/lib/landing/legal-sources";
import {
  LETTER_JOURNEY_FAQ_IDS,
  buildLetterJourney,
  renderLetterJourneyMarkdown,
} from "../src/lib/letter-journey";

/**
 * One truthful letter journey, and guidance that can be checked.
 *
 * The order of events (review, PDF, payment taken at checkout, ePost
 * submission, ePost acceptance, Swiss Post delivery) is written once, in the
 * `letterJourney` messages, and every public surface reads it from there. These
 * tests fail when a surface stops using the module, when a locale drifts, or
 * when copy anywhere promises proof, delivery or payment timing the code does
 * not deliver.
 */

const testDir = path.dirname(fileURLToPath(import.meta.url));
const frontendRoot = path.resolve(testDir, "..");
const read = (relative: string) =>
  readFileSync(path.join(frontendRoot, relative), "utf8");

const MESSAGES = { "de-CH": deCH, "en-CH": enCH, "fr-CH": frCH, "it-CH": itCH } as const;

type Tree = Record<string, unknown>;

function get(source: unknown, key: string): unknown {
  return key.split(".").reduce<unknown>((value, segment) => {
    if (!value || typeof value !== "object") return undefined;
    return (value as Tree)[segment];
  }, source);
}

function rootTranslator(messages: unknown) {
  return (key: string) => {
    const value = get(messages, key);
    if (typeof value !== "string") throw new Error(`Missing translation: ${key}`);
    return value;
  };
}

function leafKeys(source: unknown, prefix = ""): string[] {
  if (!source || typeof source !== "object") return [prefix];
  return Object.entries(source as Tree).flatMap(([key, value]) =>
    leafKeys(value, prefix ? `${prefix}.${key}` : key),
  );
}

function strings(source: unknown, prefix = ""): { key: string; text: string }[] {
  if (typeof source === "string") return [{ key: prefix, text: source }];
  if (!source || typeof source !== "object") return [];
  return Object.entries(source as Tree).flatMap(([key, value]) =>
    strings(value, prefix ? `${prefix}.${key}` : key),
  );
}

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry) ? [full] : [];
  });
}

describe("letter journey module", () => {
  it("is rendered by home, pricing, help and every template page", () => {
    expect(read("src/app/[locale]/page.tsx")).toContain("<DispatchJourney");
    expect(read("src/components/marketing/DispatchJourney.tsx")).toContain(
      "<LetterJourney",
    );
    for (const page of [
      "src/app/[locale]/help/page.tsx",
      "src/app/[locale]/pricing/page.tsx",
      "src/app/[locale]/vorlagen/[slug]/page.tsx",
    ]) {
      expect(read(page), page).toContain("<LetterJourney");
    }
    expect(read("src/components/marketing/LetterJourney.tsx")).toContain(
      "LETTER_JOURNEY_NAMESPACE",
    );
  });

  it("feeds the help and pricing FAQs (and so their FAQ JSON-LD) in every locale", () => {
    for (const [locale, messages] of Object.entries(MESSAGES)) {
      const t = rootTranslator(messages);
      const faqs = [...buildHelpFaqs(t), ...buildPricingFaqs(t)];
      const journeyAnswers = LETTER_JOURNEY_FAQ_IDS.map((id) =>
        t(`letterJourney.faq.${id}.answer`),
      );
      for (const answer of journeyAnswers) {
        expect(
          faqs.some((faq) => faq.answer === answer),
          `${locale}: ${answer.slice(0, 40)}`,
        ).toBe(true);
      }
    }
  });

  it("has the same complete keys in every locale", () => {
    const reference = leafKeys(enCH.letterJourney).sort();
    for (const [locale, messages] of Object.entries(MESSAGES)) {
      const ns = (messages as Tree).letterJourney;
      expect(leafKeys(ns).sort(), locale).toEqual(reference);
      for (const { key, text } of strings(ns)) {
        expect(text.trim().length, `${locale}.${key}`).toBeGreaterThan(0);
      }
    }
  });

  it("names ePost as printer and Swiss Post as deliverer in every locale", () => {
    for (const [locale, messages] of Object.entries(MESSAGES)) {
      const t = rootTranslator(messages);
      expect(t("letterJourney.steps.submit.body"), locale).toMatch(/ePost/);
      expect(t("letterJourney.steps.accepted.body"), locale).toMatch(/ePost/);
      expect(t("letterJourney.faq.postHandoff.answer"), locale).toMatch(/ePost/);
    }
  });

  it("is copied verbatim into llms.txt", () => {
    const journey = buildLetterJourney((key) =>
      rootTranslator(enCH)(`letterJourney.${key}`),
    );
    expect(buildLlmsTxt(null)).toContain(renderLetterJourneyMarkdown(journey));
  });
});

/**
 * Phrases that promised what the product does not do: delivery proof from
 * episto, payment only at dispatch, Swiss Post printing, or a guarantee of
 * correct form and deadlines. Legal pages (terms, privacy) are excluded: they
 * state the limits and may name these outcomes to disclaim them.
 */
const BANNED: RegExp[] = [
  /correct Swiss form and deadlines/i,
  /gilt als Nachweis|sichert den Nachweis|Zustellnachweis|Zustellung nachweisen|Nachweis über Aufgabe und Zustellung/i,
  /fait office de preuve|assure la preuve|preuve de distribution|preuve postale de remise|preuve de dépôt et de distribution/i,
  /funge da prova|garantisce la prova|prova (legale )?di recapito|prova dell['’]impostazione e del recapito/i,
  /proof of delivery|delivery record|delivery proof/i,
  /charged only after|only (be )?charged (after|when)|pay only when/i,
  /erst bei Versand bezahlen|Zahlung erst/i,
  /ne payer qu['’]au moment de l['’]envoi/i,
  /pagare solo al momento dell['’]invio/i,
  /C['’]est la réception par l['’]office qui compte|Conta la ricezione da parte dell['’]ufficio|Massgebend ist der Eingang beim Betreibungsamt/i,
  /(Swiss Post|Schweizer(ischen)? Post|Poste suisse|Posta svizzera|alla Posta)\s*,\s*(which|die|qui|che)\s+(prints|ihn druckt|es druckt|l['’]imprime|la stampa)/i,
];

const EXCLUDED_MESSAGE_PREFIXES = ["legal.", "pricing.excludedGuaranteedOutcome"];

describe("assurance phrases", () => {
  const corpus: { where: string; text: string }[] = [
    ...Object.entries(MESSAGES).flatMap(([locale, messages]) =>
      strings(messages)
        .filter(
          ({ key }) =>
            !EXCLUDED_MESSAGE_PREFIXES.some((prefix) => key.startsWith(prefix)),
        )
        .map(({ key, text }) => ({ where: `${locale}:${key}`, text })),
    ),
    ...LANDING_LOCALES.flatMap((locale) =>
      getLandingPages(locale).flatMap((page) =>
        strings(page).map(({ key, text }) => ({
          where: `${locale}/${page.slug}:${key}`,
          text,
        })),
      ),
    ),
    { where: "llms.txt", text: buildLlmsTxt(null) },
  ];

  it.each(BANNED.map((pattern) => [pattern.source, pattern] as const))(
    "never says %s",
    (_label, pattern) => {
      const hits = corpus
        .filter(({ text }) => pattern.test(text))
        .map(({ where }) => where);
      expect(hits).toEqual([]);
    },
  );
});

/** Abbreviations as cited in guide text, per language, mapped to the law id. */
const CITED_LAWS: Record<string, LawId> = {
  OR: "OR",
  CO: "OR",
  SchKG: "SchKG",
  LP: "SchKG",
  LEF: "SchKG",
  ZPO: "ZPO",
  CPC: "ZPO",
  KVG: "KVG",
  LAMal: "KVG",
  KVAG: "KVAG",
  LSAMal: "KVAG",
  LVAMal: "KVAG",
  VVG: "VVG",
  LCA: "VVG",
};

const CITATION =
  /\b[Aa]rt\.\s*(\d+[a-z]?)(?:,?\s*(?:Abs\.|al\.|cpv\.)\s*\d+)?(?:,?\s*lit\.\s*[a-z])?,?\s+(OR|CO|SchKG|LP|LEF|ZPO|CPC|KVG|LAMal|KVAG|LSAMal|LVAMal|VVG|LCA)\b/g;

describe("verifiable guidance", () => {
  it("lists a Fedlex source for every article a guide cites", () => {
    for (const locale of LANDING_LOCALES) {
      for (const page of getLandingPages(locale)) {
        const listed = new Set(
          (GUIDE_LEGAL_SOURCES[page.slug] ?? []).map(
            (ref) => `${ref.law} ${ref.article}`,
          ),
        );
        for (const { text } of strings(page)) {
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

describe("signature requirements page", () => {
  it("is linked from help and from template checklists, not only the sitemap", () => {
    const linking = sourceFiles(path.join(frontendRoot, "src"))
      .filter((file) => !file.endsWith("sitemap.ts"))
      .filter((file) =>
        readFileSync(file, "utf8").includes('href="/signature-requirements"'),
      )
      .map((file) => path.relative(frontendRoot, file));
    expect(linking).toContain(path.join("src", "app", "[locale]", "help", "page.tsx"));
    expect(linking).toContain(
      path.join("src", "app", "[locale]", "vorlagen", "[slug]", "page.tsx"),
    );
    expect(read("src/app/[locale]/vorlagen/[slug]/page.tsx")).toContain(
      "mentionsSignature(",
    );
  });

  it("is reached from at least one checklist in every guide locale", () => {
    for (const locale of LANDING_LOCALES) {
      const items = getLandingPages(locale).flatMap((page) => page.checklist);
      expect(
        items.some((item) => mentionsSignature(locale, item)),
        locale,
      ).toBe(true);
    }
  });

  it("has its help-page link text in every locale", () => {
    for (const [locale, messages] of Object.entries(MESSAGES)) {
      const t = rootTranslator(messages);
      for (const key of [
        "help.signatureTitle",
        "help.signatureBody",
        "help.signatureLink",
      ]) {
        expect(t(key).length, `${locale}:${key}`).toBeGreaterThan(0);
      }
    }
  });
});
