import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

import { getLandingPages, LANDING_LOCALES } from "../src/lib/landing-content";
import { POPULAR_LANDING_SLUGS } from "../src/lib/landing-routes";
import { buildLlmsTxt } from "../src/lib/llms-txt";
import { buildHowToJsonLd } from "../src/lib/marketing-seo";
import { mentionsSignature } from "../src/lib/landing/legal-sources";
import {
  frontendRoot,
  get,
  MESSAGES,
  must,
  read,
  rootTranslator,
  strings,
} from "./letter-guard-helpers";

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const full = path.join(dir, entry);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry) ? [full] : [];
  });
}

describe("health insurance and lease guidance (review 25.12.2026)", () => {
  const page = (locale: (typeof LANDING_LOCALES)[number], slug: string) =>
    JSON.stringify(getLandingPages(locale).find((candidate) => candidate.slug === slug));
  const NOTICE: Record<string, RegExp> = {
    "en-CH": /at least two months before it takes effect/,
    "de-CH": /mindestens zwei Monate vor deren Gültigkeit mitteilen/,
    "fr-CH": /au moins deux mois avant son entrée en vigueur/,
    "it-CH": /almeno due mesi prima della sua entrata in vigore/,
  };
  const KVV: Record<string, RegExp[]> = {
    "en-CH": [/Art\. 94 para\. 2 HIO/, /Art\. 97 para\. 2 HIO/, /Art\. 100 para\. 3 HIO/],
    "de-CH": [/Art\. 94 Abs\. 2 KVV/, /Art\. 97 Abs\. 2 KVV/, /Art\. 100 Abs\. 3 KVV/],
    "fr-CH": [/art\. 94, al\. 2, OAMal/, /art\. 97, al\. 2, OAMal/, /art\. 100, al\. 3, OAMal/],
    "it-CH": [/art\. 94 cpv\. 2 OAMal/, /art\. 97 cpv\. 2 OAMal/, /art\. 100 cpv\. 3 OAMal/],
  };
  // End of June: ordinary insurance only; bonus insurance is excluded too
  // (KVV 97 al. 2), in the note and in the FAQ answer.
  const BONUS: Record<string, RegExp> = {
    "en-CH": /excludes optional deductibles, bonus insurance[\s\S]*optional deductible, bonus insurance or/,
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
    "en-CH": /episto (writes|sends|submits|creates)|ePost/,
    "de-CH": /episto (schreibt|versendet|übermittelt|erstellt)|versendet sie|ePost/,
    "fr-CH": /episto (rédige|l’envoie|envoie|transmet)|l’envoie|ePost/,
    "it-CH": /episto (redige|La invia|invia|trasmette)|La invia|ePost/,
  };
  // Review 4: on paper a handwritten signature, or a qualified electronic
  // signature with a qualified timestamp (OR 14 al. 2bis); episto's printed
  // signature is neither.
  const PRINTED_NOT_ENOUGH: Record<string, RegExp> = {
    "en-CH": /printed signature is not sufficient/,
    "de-CH": /gedruckte Unterschrift genügt nicht/,
    "fr-CH": /signature imprimée ne suffit pas/,
    "it-CH": /firma stampata non basta/,
  };
  const QUALIFIED_ESIG: Record<string, RegExp> = {
    "en-CH": /qualified electronic signature with a qualified timestamp/,
    "de-CH": /qualifizierte elektronische Signatur mit qualifiziertem Zeitstempel/,
    "fr-CH": /signature électronique qualifiée avec horodatage qualifié/,
    "it-CH": /firma elettronica qualificata con marca temporale qualificata/,
  };
  const ON_PAPER: Record<string, RegExp> = {
    "en-CH": /On paper[^.]*by hand/,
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
      expect(lastStep).toMatch(/[Aa]rt\. 14,? (Abs\.|al\.|cpv\.|para\.) 2bis,? (OR|CO)/);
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
    "en-CH": /switch mid-year/,
    "de-CH": /unterjährig wechseln/,
    "fr-CH": /en cours d’année/,
    "it-CH": /durante l'anno/,
  };
  const FAQ_QUALIFIED: Record<string, RegExp[]> = {
    "en-CH": [/normally/, /30 November/, /Art\. 94 para\. 3 HIO/, /Art\. 97 para\. 3 HIO/, /Art\. 100 para\. 4 HIO/],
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
        /href="\/signature-requirements"|href=\{signatureHref\(page.slug\)\}/.test(readFileSync(file, "utf8")),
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

// Art. 74 para. 2 DEBA requires the exact disputed portion of the claim.
describe("partial objections to payment orders", () => {
  const disputedAmount = {
    "de-CH": /bestrittenen Betrag genau/,
    "fr-CH": /précisément le montant contesté|montant exact contesté/,
    "it-CH": /con esattezza l’importo contestato|importo esatto contestato/,
    "en-CH": /exact disputed amount/,
  };

  it.each(LANDING_LOCALES)("%s specifies the exact disputed amount", (locale) => {
    const guide = must(
      getLandingPages(locale).find((p) => p.slug === "rechtsvorschlag-erheben"),
    );
    expect(guide.steps.map((step) => step.text).join(" ")).toMatch(
      disputedAmount[locale],
    );
    expect(guide.checklist.join(" ")).toMatch(disputedAmount[locale]);
    expect(guide.faqs.map((faq) => faq.answer).join(" ")).not.toMatch(
      /anerkannten Betrag|montant reconnu|importo riconosciuto|acknowledged amount/i,
    );
  });
});

// Conservative default (owner asleep, 25.12.2026): the residential lease guide
// leads to how to sign validly, not into the episto send flow, and the
// composer offers no "end a lease" shortcut.
describe("residential lease guide does not open the send flow", () => {
  const route = read("src/app/[locale]/vorlagen/[slug]/page.tsx");
  it("swaps the CTAs, the price block and the dispatch journey for self-send guides", () => {
    expect(route).toMatch(/selfSend \? \(\s*<Link href=\{signatureHref\(page.slug\)\}/);
    expect(route).toMatch(/\{selfSend \? null : <LetterJourney muted \/>\}/);
    expect(route).toMatch(/primaryAction=\{\{ href: signatureHref\(slug\), label: ui\.selfSendCtaLabel \}\}/);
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
  it.each(["de", "fr", "it", "en"])("%s abo guide states the CHF 100 threshold and 40a–40c", (loc) => {
    const src = readFileSync(
      path.join(path.dirname(fileURLToPath(import.meta.url)), `../src/lib/landing/${loc}.ts`),
      "utf8",
    );
    expect(src).toMatch(/40a\s*(–|à)\s*40c/);
    expect(src).toMatch(/100/);
    expect(src).not.toMatch(/\(Art\. 40b OR\)|\(art\. 40b CO\)/);
  });
});
