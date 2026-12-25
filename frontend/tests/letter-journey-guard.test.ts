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
import { POPULAR_LANDING_SLUGS } from "../src/lib/landing-routes";
import { buildLlmsTxt } from "../src/lib/llms-txt";
import { buildFaqJsonLd, buildHowToJsonLd } from "../src/lib/marketing-seo";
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

function must<T>(value: T | null | undefined): T {
  if (value === null || value === undefined) throw new Error("expected a value");
  return value;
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

  it("describes the emails that are actually sent, in every locale", () => {
    const RECEIPT: Record<string, RegExp> = {
      "en-CH": /payment receipt by email/,
      "de-CH": /Zahlungsquittung per E-Mail/,
      "fr-CH": /reçu de paiement par e-mail/,
      "it-CH": /ricevuta di pagamento per e-mail/,
    };
    const ONE_CONFIRMATION: Record<string, RegExp> = {
      "en-CH": /one dispatch confirmation by email/,
      "de-CH": /eine einzige Versandbestätigung per E-Mail/,
      "fr-CH": /une seule confirmation d’envoi par e-mail/,
      "it-CH": /un’unica conferma di spedizione per e-mail/,
    };
    const ATTACHMENT_QUALIFIED: Record<string, RegExp> = {
      "en-CH": /attached when it is small enough/,
      "de-CH": /Ist das PDF klein genug für den E-Mail-Versand/,
      "fr-CH": /joint lorsqu’il est assez léger/,
      "it-CH": /allegato se è abbastanza leggero/,
    };
    for (const [locale, messages] of Object.entries(MESSAGES)) {
      const t = rootTranslator(messages);
      expect(t("letterJourney.steps.pay.body"), locale).toMatch(must(RECEIPT[locale]));
      expect(t("letterJourney.steps.accepted.body"), locale).toMatch(
        must(ONE_CONFIRMATION[locale]),
      );
      expect(t("letterJourney.steps.accepted.body"), locale).toMatch(
        must(ATTACHMENT_QUALIFIED[locale]),
      );
    }
  });

  it("leaves no unfilled placeholder in llms.txt", () => {
    expect(buildLlmsTxt(null)).not.toContain("{{");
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
  /charged only after|only (be )?charged (after|when)|pay only when/i,
  /erst bei Versand bezahlen|Zahlung erst/i,
  /ne payer qu['’]au moment de l['’]envoi/i,
  /pagare solo al momento dell['’]invio/i,
  /C['’]est la réception par l['’]office qui compte|Conta la ricezione da parte dell['’]ufficio|Massgebend ist der Eingang beim Betreibungsamt/i,
  /(Swiss Post|Schweizer(ischen)? Post|Poste suisse|Posta svizzera|alla Posta)\s*,\s*(which|die|qui|che)\s+(prints|ihn druckt|es druckt|l['’]imprime|la stampa)/i,
  // A printed signature never satisfies statutory written form (OR 14,
  // 266l/266o): no "check whether the recipient accepts it" way out.
  /ob die Vermieterschaft die Kündigung in dieser Form akzeptiert|ob der Empfänger den Brief in dieser Form akzeptiert/i,
  /si le bailleur accepte la résiliation sous cette forme|si le destinataire accepte le courrier sous cette forme/i,
  /se il locatore accetta la disdetta in questa forma|se il destinatario accetta la lettera in questa forma/i,
  /whether the recipient accepts the letter in this form/i,
  // Emails (docs/04-product/email-flows.md, LOCKED 2026-08-21): no email at
  // submission; one dispatch confirmation at acceptance, whose PDF attachment
  // is best-effort (oversized or failed renders are sent without it).
  /You get an email once the letter has been submitted|Sie erhalten eine E-Mail, sobald der Brief übermittelt ist|Vous recevez un e-mail dès que la lettre est transmise|Riceve un[’']e-mail non appena la lettera è stata trasmessa/i,
  /an email with the ePost reference and episto's dispatch statement \(PDF\)|eine E-Mail mit der ePost-Referenz und dem Versandnachweis von episto \(PDF\)|un e-mail avec la référence ePost et le justificatif d’envoi d’episto \(PDF\)|un[’']e-mail con il riferimento ePost e l[’']attestazione di spedizione di episto \(PDF\)/i,
  // The tracking number is in that single email only if ePost has provided it
  // by acceptance; no later email delivers it.
  /tracking number,? (by email,? )?as soon as ePost provides it|Sendungsnummer der Post,? (per E-Mail,? )?sobald ePost sie liefert|Sobald ePost die Sendungsnummer liefert/i,
  /numéro de suivi de la Poste,? (par e-mail,? )?dès qu’ePost le fournit|Dès qu’ePost fournit le numéro de suivi/i,
  /numero d[’']invio della Posta,? (per e-mail,? )?non appena ePost lo fornisce|Non appena ePost fornisce il numero d[’']invio/i,
  // KVG 7: the 30 November route follows the premium notice every insurer
  // must send; it is not the exception to an "unchanged premium" rule.
  /Ohne Prämienänderung|Sans changement de prime|Senza modifica del premio/i,
];

// Only the postal service provides evidence of delivery. Keep checking
// every other clause, including claims about episto's dispatch statement.
const DELIVERY_PROOF = [
  /gilt als Nachweis|sichert den Nachweis|Zustellnachweis|Zustellung nachweisen|Nachweis über Aufgabe und Zustellung/i,
  /fait office de preuve|assure la preuve|preuve de distribution|preuve postale de remise|preuve de dépôt et de distribution/i,
  /funge da prova|garantisce la prova|prova (legale )?di recapito|prova dell['’]impostazione e del recapito/i,
  /proof of (posting and )?delivery|delivery record|delivery proof/i,
];
const POSTAL_PROOF_SENTENCES = new Set([
  "Mit Zustellnachweis der Post.",
  "Pour un recommandé, les justificatifs de la Poste servent de preuve de dépôt et de distribution.",
  "Le justificatif de la Poste vaut preuve de distribution.",
  "Preuve de distribution par la Poste.",
  "Per una raccomandata, le ricevute della Posta valgono come prova dell'impostazione e del recapito.",
  "La ricevuta della Posta vale come prova di recapito.",
  "Prova di recapito della Posta.",
  "For registered mail, Swiss Post records provide proof of posting and delivery.",
  "Swiss Post provides proof of delivery.",
  "Swiss Post provides proof of delivery for registered mail.",
]);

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

  it("reserves proof of delivery for Swiss Post", () => {
    const hits = corpus.flatMap(({ where, text }) =>
      text
        .replace(`- ${enCH.letterJourney.evidence.registered.title}: `, "")
        .split(/(?<=[.!?])\s+|\n+/u)
        .filter((sentence) => !POSTAL_PROOF_SENTENCES.has(sentence))
        .filter((sentence) => DELIVERY_PROOF.some((pattern) => pattern.test(sentence)))
        .map((sentence) => ({ where, sentence })),
    );
    expect(hits).toEqual([]);
  });

  const postalProof = {
    "de-CH": /Nachweis der Post.*Aufgabe und Zustellung/,
    "fr-CH": /justificatifs de la Poste.*preuve de dépôt et de distribution/,
    "it-CH": /ricevute della Posta.*prova dell'impostazione e del recapito/,
    "en-CH": /Swiss Post records provide proof of posting and delivery/,
  };

  it("keeps the postal evidence in the journey and the help FAQ schema", () => {
    for (const locale of Object.keys(MESSAGES) as Array<keyof typeof MESSAGES>) {
      const t = rootTranslator(MESSAGES[locale]);
      expect(t("letterJourney.evidence.registered.body")).toMatch(postalProof[locale]);
      const tracking = buildHelpFaqs(t).filter(({ id }) => id === "tracking");
      expect(buildFaqJsonLd(tracking).mainEntity[0]?.acceptedAnswer.text).toMatch(postalProof[locale]);
    }
    expect(buildLlmsTxt(null)).toMatch(postalProof["en-CH"]);
  });

  it.each([...LANDING_LOCALES])("%s: the registered mail guide includes postal evidence", (locale) => {
    const guide = must(getLandingPages(locale).find((p) => p.slug === "einschreiben-online"));
    const howTo = buildHowToJsonLd({ name: guide.h1, description: guide.quickAnswer, steps: guide.steps });
    expect(howTo.description).toMatch(postalProof[locale]);
    expect(howTo.step.some(({ text }) => postalProof[locale].test(text))).toBe(true);
    expect(JSON.stringify(buildFaqJsonLd(guide.faqs))).toMatch(postalProof[locale]);
  });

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
  KVV: "KVV",
  OAMal: "KVV",
  KVAG: "KVAG",
  LSAMal: "KVAG",
  LVAMal: "KVAG",
  VVG: "VVG",
  LCA: "VVG",
};

const CITATION =
  /\b[Aa]rt\.\s*(\d+[a-z]?)(?:,?\s*(?:Abs\.|al\.|cpv\.)\s*\d+)?(?:,?\s*lit\.\s*[a-z])?,?\s+(OR|CO|SchKG|LP|LEF|ZPO|CPC|KVG|LAMal|KVV|OAMal|KVAG|LSAMal|LVAMal|VVG|LCA)\b/g;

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

describe("health insurance and lease guidance (review 25.12.2026)", () => {
  const page = (locale: (typeof LANDING_LOCALES)[number], slug: string) =>
    JSON.stringify(getLandingPages(locale).find((candidate) => candidate.slug === slug));
  const NOTICE: Record<string, RegExp> = {
    "de-CH": /mindestens zwei Monate vor deren Gültigkeit mitteilen/,
    "fr-CH": /au moins deux mois avant son entrée en vigueur/,
    "it-CH": /almeno due mesi prima della sua entrata in vigore/,
  };
  const KVV: Record<string, RegExp[]> = {
    "de-CH": [/Art\. 94 Abs\. 2 KVV/, /Art\. 97 Abs\. 2 KVV/, /Art\. 100 Abs\. 3 KVV/],
    "fr-CH": [/art\. 94, al\. 2, OAMal/, /art\. 97, al\. 2, OAMal/, /art\. 100, al\. 3, OAMal/],
    "it-CH": [/art\. 94 cpv\. 2 OAMal/, /art\. 97 cpv\. 2 OAMal/, /art\. 100 cpv\. 3 OAMal/],
  };
  // End of June: ordinary insurance only; bonus insurance is excluded too
  // (KVV 97 al. 2), in the note and in the FAQ answer.
  const BONUS: Record<string, RegExp> = {
    "de-CH": /nicht in der Bonusversicherung[\s\S]*in der Bonusversicherung oder/,
    "fr-CH": /ni dans l’assurance avec bonus[\s\S]*dans l’assurance avec bonus ou/,
    "it-CH": /non nell'assicurazione con bonus[\s\S]*nell'assicurazione con bonus o/,
  };

  it.each([...LANDING_LOCALES])(
    "%s: the November route follows the two-month premium notice; June is restricted",
    (locale) => {
      const text = page(locale, "krankenkasse-kuendigen");
      expect(text).toMatch(must(NOTICE[locale]));
      for (const pattern of must(KVV[locale])) expect(text).toMatch(pattern);
      expect(text).toMatch(must(BONUS[locale]));
    },
  );

  it.each([...LANDING_LOCALES])(
    "%s: a printed signature voids a residential lease termination (OR 266o)",
    (locale) => {
      expect(page(locale, "wohnung-kuendigen")).toMatch(/266o (OR|CO)/);
    },
  );

  // Review 3: what a search result and the HowTo rich result say about the
  // lease guide. episto's dispatch carries a printed signature, so it is not
  // a valid way for a tenant to terminate a residential lease (OR 266l/266o).
  const DISPATCH_CLAIM: Record<string, RegExp> = {
    "de-CH": /episto (schreibt|versendet|übermittelt|erstellt)|versendet sie|ePost/,
    "fr-CH": /episto (rédige|l’envoie|envoie|transmet)|l’envoie|ePost/,
    "it-CH": /episto (redige|La invia|invia|trasmette)|La invia|ePost/,
  };
  // Review 4: on paper a handwritten signature, or a qualified electronic
  // signature with a qualified timestamp (OR 14 al. 2bis); episto's printed
  // signature is neither.
  const PRINTED_NOT_ENOUGH: Record<string, RegExp> = {
    "de-CH": /gedruckte Unterschrift genügt nicht/,
    "fr-CH": /signature imprimée ne suffit pas/,
    "it-CH": /firma stampata non basta/,
  };
  const QUALIFIED_ESIG: Record<string, RegExp> = {
    "de-CH": /qualifizierte elektronische Signatur mit qualifiziertem Zeitstempel/,
    "fr-CH": /signature électronique qualifiée avec horodatage qualifié/,
    "it-CH": /firma elettronica qualificata con marca temporale qualificata/,
  };
  const ON_PAPER: Record<string, RegExp> = {
    "de-CH": /Auf Papier[^.]*von Hand/,
    "fr-CH": /Sur papier[^.]*à la main/,
    "it-CH": /Su carta[^.]*a mano/,
  };
  it.each([...LANDING_LOCALES])(
    "%s: lease metadata and HowTo do not offer episto dispatch as a valid termination",
    (locale) => {
      const lease = getLandingPages(locale).find((p) => p.slug === "wohnung-kuendigen");
      if (!lease) throw new Error(`${locale}: wohnung-kuendigen missing`);
      const howTo = JSON.stringify(
        buildHowToJsonLd({ name: lease.h1, description: lease.quickAnswer, steps: lease.steps }),
      );
      const surfaces = { metaTitle: lease.metaTitle, metaDescription: lease.metaDescription, howTo };
      for (const [surface, text] of Object.entries(surfaces)) {
        expect(text, `${locale} ${surface}`).not.toMatch(must(DISPATCH_CLAIM[locale]));
      }
      expect(lease.metaDescription).toMatch(must(PRINTED_NOT_ENOUGH[locale]));
      expect(lease.quickAnswer).toMatch(must(PRINTED_NOT_ENOUGH[locale]));
      expect(lease.quickAnswer).toMatch(must(QUALIFIED_ESIG[locale]));
      expect(howTo).toMatch(/[Aa]rt\. 266l\b/);
      const lastStep = JSON.stringify(lease.steps.at(-1));
      expect(lastStep).toMatch(/266o (OR|CO)/);
      expect(lastStep).toMatch(must(ON_PAPER[locale]));
      expect(lastStep).toMatch(must(QUALIFIED_ESIG[locale]));
      expect(lastStep).toMatch(/[Aa]rt\. 14,? (Abs\.|al\.|cpv\.) 2bis,? (OR|CO)/);
    },
  );

  // A scripted edit once repeated a sentence in a quick answer.
  it.each([...LANDING_LOCALES])("%s: no guide text repeats a sentence back to back", (locale) => {
    for (const page of getLandingPages(locale)) {
      for (const { text } of strings(page)) {
        // Split before a capital so that "Art. 266l" stays in one sentence.
        const sentences = text.split(/(?<=[.!?])\s+(?=[A-ZÄÖÜÀÉÈ])/u);
        for (let i = 1; i < sentences.length; i++) {
          expect(sentences[i], `${locale}/${page.slug}`).not.toBe(sentences[i - 1]);
        }
      }
    }
  });

  // Review 3: the year-end restriction for special models is the ordinary
  // rule; the November route and the KVG 7 reservations still apply.
  const FAQ_QUESTION: Record<string, RegExp> = {
    "de-CH": /unterjährig wechseln/,
    "fr-CH": /en cours d’année/,
    "it-CH": /durante l'anno/,
  };
  const FAQ_QUALIFIED: Record<string, RegExp[]> = {
    "de-CH": [/ordentlicherweise/, /30\. November/, /Art\. 94 Abs\. 3 KVV/, /Art\. 97 Abs\. 3 KVV/, /Art\. 100 Abs\. 4 KVV/],
    "fr-CH": [/en règle générale/, /30 novembre/, /art\. 94, al\. 3, OAMal/, /art\. 97, al\. 3, OAMal/, /art\. 100, al\. 4, OAMal/],
    "it-CH": [/di regola/, /30 novembre/, /art\. 94 cpv\. 3 OAMal/, /art\. 97 cpv\. 3 OAMal/, /art\. 100 cpv\. 4 OAMal/],
  };
  it.each([...LANDING_LOCALES])(
    "%s: the mid-year FAQ states year end as the ordinary rule, with its reservations",
    (locale) => {
      const faq = getLandingPages(locale)
        .find((p) => p.slug === "krankenkasse-kuendigen")
        ?.faqs.find((item) => must(FAQ_QUESTION[locale]).test(item.question));
      if (!faq) throw new Error(`${locale}: mid-year FAQ missing`);
      for (const pattern of must(FAQ_QUALIFIED[locale])) expect(faq.answer).toMatch(pattern);
      expect(faq.answer).not.toMatch(/nur auf Ende Jahr möglich|que pour la fin de l’année|solo per la fine dell'anno/);
    },
  );

  it("says the same on the signature page in every locale", () => {
    for (const [locale, messages] of Object.entries(MESSAGES)) {
      const t = rootTranslator(messages);
      expect(t("signatureRequirements.sections.whenRequired.writtenForm"), locale).toMatch(
        /266o (OR|CO)/,
      );
    }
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

// After-pass review (25.12.2026): ePost may never return a Swiss Post
// tracking number, so no episto surface may promise one unconditionally.
// Every sentence that names the tracking number (or tracking) carries the
// condition, in guides, metadata, FAQ (and so FAQ JSON-LD), messages and
// llms.txt.
describe("registered mail tracking is always conditional", () => {
  const TERM: Record<string, RegExp> = {
    "de-CH": /Sendungsnummer/i,
    "fr-CH": /num[ée]ro de suivi/i,
    "it-CH": /numero d['’]invio/i,
    "en-CH": /tracking number/i,
  };
  // Allowed: a negation ("no tracking number"), posting it yourself at the
  // counter, or the condition tied to ePost.
  const NEGATION: Record<string, RegExp> = {
    "de-CH": /\b(kein|keine|keinen)\b/i,
    "fr-CH": /\b(aucun|pas de)\b/i,
    "it-CH": /\b(nessun|non)\b/i,
    "en-CH": /\b(no|not)\b/i,
  };
  const COUNTER: Record<string, RegExp> = {
    "de-CH": /Postschalter/,
    "fr-CH": /guichet/,
    "it-CH": /sportello/,
    "en-CH": /post office counter/,
  };
  const CONDITION: Record<string, RegExp> = {
    "de-CH": /\b(falls|wenn|sofern|ob)\b/i,
    "fr-CH": /\b(si|lorsque)\b/i,
    "it-CH": /\b(se|qualora)\b/i,
    "en-CH": /\b(if|when|whether)\b/i,
  };
  const allowed = (locale: string, s: string) =>
    must(NEGATION[locale]).test(s) ||
    must(COUNTER[locale]).test(s) ||
    (/ePost/.test(s) && must(CONDITION[locale]).test(s));
  // Clauses: lines (markdown bullets), sentences and semicolon clauses, so a
  // condition or negation elsewhere in the text cannot cover the promise.
  const sentences = (text: string) =>
    text
      .split(/\n+|(?<=[.!?])\s+(?=[A-ZÄÖÜÀÉÈ«])|\s*;\s*/u)
      .filter((s) => s.split(/\s+/).length >= 3);

  function unconditional(locale: string, items: { key: string; text: string }[]) {
    // UI labels ("Tracking number") name the field; they promise nothing.
    return items.filter(({ key }) => !/Label$/.test(key)).flatMap(({ key, text }) =>
      sentences(text)
        .filter((s) => must(TERM[locale]).test(s) && !allowed(locale, s))
        .map((s) => `${key}: ${s}`),
    );
  }

  it.each([...LANDING_LOCALES])("%s guides and their metadata", (locale) => {
    const items = getLandingPages(locale).flatMap((page) => strings(page, page.slug));
    expect(unconditional(locale, items)).toEqual([]);
  });

  it.each(Object.keys(MESSAGES))("%s messages (pricing, help, journey, app)", (locale) => {
    const items = strings(MESSAGES[locale as keyof typeof MESSAGES]);
    expect(unconditional(locale, items)).toEqual([]);
  });

  it("llms.txt", () => {
    expect(unconditional("en-CH", [{ key: "llms.txt", text: buildLlmsTxt(null) }])).toEqual([]);
  });
});

// After-pass review (25.12.2026): a tenant's residential lease termination
// sent through episto is void (printed signature, OR 266l/266o), so it is
// not promoted as a common use. The guide page itself stays, with its warning.
describe("residential lease termination is not promoted as a common use", () => {
  const LEASE = /Miet|Wohnung|bail|logement|locazione|appartament|lease|tenan/i;

  it("is not in the popular templates (homepage band, 404 page)", () => {
    expect(POPULAR_LANDING_SLUGS as readonly string[]).not.toContain("wohnung-kuendigen");
  });

  it("is not a homepage use case in any locale", () => {
    expect(read("src/components/marketing/UseCaseGrid.tsx")).not.toMatch(/"lease"/);
    for (const [locale, messages] of Object.entries(MESSAGES)) {
      const useCases = get(messages, "marketing.homepage.useCases");
      for (const { key, text } of strings(useCases)) {
        expect(text, `${locale} ${key}`).not.toMatch(LEASE);
      }
    }
  });

  it("is not a common use in llms.txt, and its guide link carries the warning", () => {
    const llms = buildLlmsTxt(null);
    const commonUses = llms.split("\n").find((line) => line.startsWith("- Common uses:"));
    expect(commonUses).toBeDefined();
    expect(commonUses).not.toMatch(LEASE);
    const leaseLine = llms.split("\n").find((line) => line.includes("/wohnung-kuendigen"));
    expect(leaseLine).toMatch(/void/);
    expect(leaseLine).toMatch(/266o/);
  });
});

// Review 5: the confirmation email carries the number only if ePost reports
// it with the acceptance (dispatch-reconciliation.service.ts stores the
// acceptance status and queues the email with it; an earlier number is
// overwritten). The minimum processing time is stated in the terms.
describe("tracking and timing wording matches what the backend does", () => {
  const STALE_TRACKING =
    /bis dahin geliefert|bereits geliefert|bis zur Annahme des Briefes (geliefert|liefert)|already provided|provided it by|by the time it accepts|d’ici là|déjà fourni|d’ici l’acceptation|au moment où il accepte|entro quel momento|già fornito|entro l'accettazione|al momento dell’accettazione/;
  const surfaces = () => [
    ...LANDING_LOCALES.flatMap((locale) =>
      getLandingPages(locale).flatMap((page) => strings(page, `${locale}/${page.slug}`)),
    ),
    ...Object.entries(MESSAGES).flatMap(([locale, messages]) =>
      strings(messages, locale).filter(({ key }) => !key.includes(".legal.terms.")),
    ),
    { key: "llms.txt", text: buildLlmsTxt(null) },
  ];

  it("ties the tracking number to the acceptance report", () => {
    const hits = surfaces().filter(({ text }) => STALE_TRACKING.test(text)).map(({ key }) => key);
    expect(hits).toEqual([]);
  });

  const leadTime = {
    "de-CH": /mindestens einen Tag/,
    "fr-CH": /au moins un jour/,
    "it-CH": /almeno un giorno/,
    "en-CH": /at least one day/,
  };

  it("includes processing time in the journey, both FAQ schemas and llms.txt", () => {
    for (const locale of Object.keys(MESSAGES) as Array<keyof typeof MESSAGES>) {
      const t = rootTranslator(MESSAGES[locale]);
      expect(t("letterJourney.steps.accepted.body")).toMatch(leadTime[locale]);
      for (const faqs of [buildHelpFaqs(t), buildPricingFaqs(t)]) {
        const timing = faqs.filter(({ id }) => id === "dispatchTiming");
        expect(buildFaqJsonLd(timing).mainEntity[0]?.acceptedAnswer.text).toMatch(leadTime[locale]);
      }
    }
    expect(buildLlmsTxt(null)).toMatch(leadTime["en-CH"]);
  });

  // BAG, "Quel est le délai de préavis pour changer de caisse-maladie ?"
  // https://www.bag.admin.ch/fr/primes-et-couts-reponses-aux-questions-frequentes
  const receipt = {
    "de-CH": /Eingang, nicht der Poststempel/,
    "fr-CH": /réception.*pas le cachet postal|réception, et non le cachet postal/,
    "it-CH": /ricevimento, non il timbro postale/,
  };

  it.each([...LANDING_LOCALES])("%s: receipt governs health insurance notices", (locale) => {
    const pages = getLandingPages(locale);
    const health = must(pages.find((p) => p.slug === "krankenkasse-kuendigen"));
    expect(JSON.stringify(health.notes)).toMatch(receipt[locale]);
    expect(JSON.stringify(buildFaqJsonLd(health.faqs))).toMatch(receipt[locale]);
    const objection = must(pages.find((p) => p.slug === "rechtsvorschlag-erheben"));
    expect(JSON.stringify(objection.steps)).toMatch(leadTime[locale]);
    expect(JSON.stringify(buildFaqJsonLd(objection.faqs))).toMatch(leadTime[locale]);
    expect(JSON.stringify(objection)).not.toMatch(/Poststempel|cachet postal|timbro postale/i);
  });
});

// Conservative default (owner asleep, 25.12.2026): the residential lease guide
// leads to how to sign validly, not into the episto send flow, and the
// composer offers no "end a lease" shortcut.
describe("residential lease guide does not open the send flow", () => {
  const route = read("src/app/[locale]/vorlagen/[slug]/page.tsx");
  it("swaps the CTAs, the price block and the dispatch journey for self-send guides", () => {
    expect(route).toMatch(/selfSend \? \(\s*<Link href=\{SIGNATURE_HREF\}/);
    expect(route).toMatch(/\{selfSend \? null : <LetterJourney muted \/>\}/);
    expect(route).toMatch(/primaryAction=\{\{ href: SIGNATURE_HREF, label: ui\.selfSendCtaLabel \}\}/);
  });
  it("has no lease shortcut in the composer", () => {
    expect(read("src/components/product/draft-flow/intake-shortcuts.ts")).not.toMatch(/lease/i);
    expect(read("src/app/[locale]/draft/new/page.tsx")).not.toMatch(/lease-cancellation|LeasePrompt/);
    for (const [locale, messages] of Object.entries(MESSAGES)) {
      expect(JSON.stringify(messages), locale).not.toMatch(/intakeQuickActionLease/);
    }
  });
});

describe("withdrawal right is qualified (OR 40a-40c)", () => {
  it.each(["de", "fr", "it"])("%s abo guide states the CHF 100 threshold and 40a–40c", (loc) => {
    const src = readFileSync(
      path.join(path.dirname(fileURLToPath(import.meta.url)), `../src/lib/landing/${loc}.ts`),
      "utf8",
    );
    expect(src).toMatch(/40a\s*(–|à)\s*40c/);
    expect(src).toMatch(/100/);
    expect(src).not.toMatch(/\(Art\. 40b OR\)|\(art\. 40b CO\)/);
  });
});
