/**
 * Primary sources behind the consequential legal statements in the guides.
 *
 * Every reference below was compared with the consolidated Fedlex text on
 * LEGAL_SOURCES_CHECKED_ON (OR edition of 1.10.2026, SchKG 1.1.2026, ZPO and
 * KVG 1.7.2026, KVV 22.10.2026, VVG 1.1.2024, KVAG current). The date is the day the wording
 * of the guides was checked against those articles; it is not a legal review
 * or an approval by a lawyer, and the guides must not say so.
 */
import type { LandingLocale } from "../landing-routes";

export const LEGAL_SOURCES_CHECKED_ON = "2026-12-25";

const LAWS = {
  VwVG: {
    eli: "cc/1969/737_757_755",
    abbr: { de: "VwVG", fr: "PA", it: "PA", en: "APA" },
  },
  OR: { eli: "cc/27/317_321_377", abbr: { de: "OR", fr: "CO", it: "CO", en: "CO" } },
  SchKG: {
    eli: "cc/11/529_488_529",
    abbr: { de: "SchKG", fr: "LP", it: "LEF", en: "DEBA" },
  },
  ZPO: { eli: "cc/2010/262", abbr: { de: "ZPO", fr: "CPC", it: "CPC", en: "CPC" } },
  KVG: {
    eli: "cc/1995/1328_1328_1328",
    abbr: { de: "KVG", fr: "LAMal", it: "LAMal", en: "HIA" },
  },
  KVV: {
    eli: "cc/1995/3867_3867_3867",
    abbr: { de: "KVV", fr: "OAMal", it: "OAMal", en: "HIO" },
  },
  KVAG: {
    eli: "cc/2015/839",
    abbr: { de: "KVAG", fr: "LSAMal", it: "LVAMal", en: "HISA" },
  },
  VVG: { eli: "cc/24/719_735_717", abbr: { de: "VVG", fr: "LCA", it: "LCA", en: "ICA" } },
} as const;

export type LawId = keyof typeof LAWS;

export interface LegalReference {
  law: LawId;
  /** Article number as printed, e.g. "266c", "74". */
  article: string;
}

type FedlexLanguage = "de" | "fr" | "it" | "en";

/** Fedlex anchor id for an article: "266c" -> "art_266_c", "74" -> "art_74". */
export function fedlexArticleAnchor(article: string): string {
  const match = /^(\d+)([a-z]*)$/.exec(article);
  if (!match) throw new Error(`Unsupported article number: ${article}`);
  const [, number, suffix] = match;
  return suffix ? `art_${number}_${suffix}` : `art_${number}`;
}

export function fedlexUrl(reference: LegalReference, language: FedlexLanguage): string {
  // Fedlex publishes the consolidated text in de/fr/it; English is a partial
  // courtesy translation, so English pages link the German original.
  const lang = language === "en" ? "de" : language;
  return `https://www.fedlex.admin.ch/eli/${LAWS[reference.law].eli}/${lang}#${fedlexArticleAnchor(reference.article)}`;
}

export function legalReferenceLabel(
  reference: LegalReference,
  language: FedlexLanguage,
): string {
  const prefix = language === "de" ? "Art." : "art.";
  return `${prefix} ${reference.article} ${LAWS[reference.law].abbr[language]}`;
}

/** Sources per guide slug. Guides without binding statutory statements have none. */
export const GUIDE_LEGAL_SOURCES: Readonly<Record<string, readonly LegalReference[]>> = {
  "wohnung-kuendigen": [
    { law: "OR", article: "266c" },
    { law: "OR", article: "266l" },
    { law: "OR", article: "266o" },
    { law: "OR", article: "266m" },
    { law: "OR", article: "264" },
    { law: "OR", article: "14" },
  ],
  "abo-kuendigen": [
    { law: "OR", article: "40a" },
    { law: "OR", article: "40b" },
    { law: "OR", article: "40c" },
  ],
  "krankenkasse-kuendigen": [
    { law: "KVG", article: "7" },
    { law: "KVV", article: "94" },
    { law: "KVV", article: "97" },
    { law: "KVV", article: "100" },
    { law: "KVAG", article: "5" },
  ],
  "arbeitsvertrag-kuendigen": [
    { law: "OR", article: "335c" },
    { law: "OR", article: "14" },
  ],
  "versicherung-kuendigen": [{ law: "VVG", article: "35a" }],
  "mahnung-schreiben": [
    { law: "OR", article: "102" },
    { law: "OR", article: "104" },
  ],
  "mietzins-senken": [{ law: "OR", article: "270a" }],
  "nebenkostenabrechnung-pruefen": [
    { law: "OR", article: "257a" },
    { law: "OR", article: "257b" },
  ],
  "rechtsvorschlag-erheben": [
    { law: "SchKG", article: "74" },
    { law: "SchKG", article: "31" },
    { law: "ZPO", article: "143" },
  ],
  "mietmangel-melden": [{ law: "OR", article: "259a" }],
  "arbeitszeugnis-korrigieren": [{ law: "OR", article: "330a" }],
};

export interface GuideReferenceUi {
  sourcesTitle: string;
  /** Receives the formatted check date. */
  sourcesCheckedOn: (date: string) => string;
  sourcesNote: string;
  signatureWarning: string;
  signatureLink: string;
}

export const GUIDE_REFERENCE_UI: Record<LandingLocale, GuideReferenceUi> = {
  "en-CH": {
    signatureWarning: "Check the signature requirements before sending. episto prints your signature. This is insufficient if a handwritten original is required.",
    sourcesTitle: "Legal sources",
    sourcesCheckedOn: (date) => `Source texts checked on ${date}. Links open Fedlex in German.`,
    sourcesNote: "Check the wording of your contract, regulations or appeal instructions for any special rules.",
    signatureLink: "Which signature do I need?",
  },
  "de-CH": {
    signatureWarning: "Prüfen Sie die Formvorschriften. Die gedruckte Unterschrift von episto genügt nicht, wenn Sie eigenhändig unterschreiben müssen.",
    sourcesTitle: "Gesetzliche Grundlagen",
    sourcesCheckedOn: (date) => `Mit dem Gesetzestext auf Fedlex abgeglichen am ${date}.`,
    sourcesNote:
      "Die Hinweise ersetzen keine Rechtsberatung. Vertrag, Reglement oder Rechtsmittelbelehrung können Abweichendes vorsehen.",
    signatureLink: "Welche Unterschrift genügt?",
  },
  "fr-CH": {
    signatureWarning: "Vérifiez la forme exigée. La signature imprimée par episto ne suffit pas si l’original manuscrit est requis.",
    sourcesTitle: "Bases légales",
    sourcesCheckedOn: (date) => `Comparé au texte légal sur Fedlex le ${date}.`,
    sourcesNote:
      "Ces indications ne remplacent pas un conseil juridique. Le contrat, un règlement ou l’indication des voies de droit peuvent prévoir autre chose.",
    signatureLink: "Quelle signature suffit ?",
  },
  "it-CH": {
    signatureWarning: "Verifichi la forma richiesta. La firma stampata da episto non basta se occorre l’originale autografo.",
    sourcesTitle: "Basi legali",
    sourcesCheckedOn: (date) => `Confrontato con il testo di legge su Fedlex il ${date}.`,
    sourcesNote:
      "Queste indicazioni non sostituiscono una consulenza legale. Contratto, regolamento o indicazione dei rimedi giuridici possono prevedere altro.",
    signatureLink: "Quale firma è sufficiente?",
  },
};

const LANDING_LANGUAGE: Record<LandingLocale, FedlexLanguage> = {
  "en-CH": "en",
  "de-CH": "de",
  "fr-CH": "fr",
  "it-CH": "it",
};

// A sector or procedure-specific example is not a rule for all complaints or
// objections. Keep its scope visible in the link, separate from general advice.
export function getProcedureExample(slug: string, locale: LandingLocale) {
  const language = LANDING_LANGUAGE[locale];
  if (slug === "einsprache-erheben") {
    const article = { law: "VwVG", article: "22" } as const;
    const scope = {
      "en-CH": "Example of time limits in federal administrative proceedings (in German)",
      "de-CH": "Beispiel für Fristen im Verwaltungsverfahren des Bundes",
      "fr-CH": "Exemple de délais en procédure administrative fédérale",
      "it-CH": "Esempio di termini nella procedura amministrativa federale",
    };
    return {
      href: fedlexUrl(article, language),
      label: `${scope[locale]} (${legalReferenceLabel(article, language)})`,
    };
  }
  if (slug === "beschwerde-schreiben") {
    return {
      "en-CH": {
        label: "Telecommunications example — ombudscom conciliation requirements (in German)",
        href: "https://www.ombudscom.ch/kontakt/schlichtungsbegehren",
      },
      "de-CH": {
        label: "Beispiel Telekommunikation – Voraussetzungen für eine Schlichtung bei ombudscom",
        href: "https://www.ombudscom.ch/kontakt/schlichtungsbegehren",
      },
      "fr-CH": {
        label: "Exemple des télécommunications – réclamation préalable à la conciliation chez ombudscom",
        href: "https://ombudscom.ch/fr/procedure-de-conciliation/checkliste-lettre-plaintes",
      },
      "it-CH": {
        label: "Esempio delle telecomunicazioni – requisiti per la conciliazione presso ombudscom",
        href: "https://www.ombudscom.ch/it/contatto/richiesta-conciliazione/",
      },
    }[locale];
  }
  return null;
}

export function getGuideLegalSources(
  slug: string,
  locale: LandingLocale,
): { label: string; href: string }[] {
  const language = LANDING_LANGUAGE[locale];
  return (GUIDE_LEGAL_SOURCES[slug] ?? []).map((reference) => ({
    label: legalReferenceLabel(reference, language),
    href: fedlexUrl(reference, language),
  }));
}

export function formatCheckedOn(): string {
  const [year, month, day] = LEGAL_SOURCES_CHECKED_ON.split("-");
  return `${day}.${month}.${year}`;
}

/**
 * Checklist items that ask for a signature link to the signature options page,
 * which explains typed/drawn signatures and when a handwritten one is needed.
 */
const SIGNATURE_PATTERN: Record<LandingLocale, RegExp> = {
  "en-CH": /\bsign(?:ature|atures|ed)?\b/i,
  "de-CH": /unterschrift|unterschreib/i,
  "fr-CH": /signature|signé/i,
  "it-CH": /firma|firmat/i,
};

export function mentionsSignature(locale: LandingLocale, text: string): boolean {
  return SIGNATURE_PATTERN[locale].test(text);
}
