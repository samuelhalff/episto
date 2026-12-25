/**
 * Lead-generation landing pages, keyed by locale.
 *
 * Content lives in per-locale modules (landing/de.ts, fr.ts, it.ts); this
 * barrel exposes the lookup helpers plus the localized UI chrome. Slugs are
 * shared across locales so hreflang alternates map 1:1. en-CH is not part of
 * the initiative.
 */
import { DE_LANDING_PAGES } from "./landing/de";
import { FR_LANDING_PAGES } from "./landing/fr";
import { IT_LANDING_PAGES } from "./landing/it";
import type { LandingPage } from "./landing/types";
import type { LandingLocale } from "./landing-routes";
import { isLandingLocale } from "./landing-ui";

export type { LandingPage, LandingStep, LandingFaq, LandingNote } from "./landing/types";

// Locales and slugs live in the lightweight ./landing-routes registry (shared
// with the edge middleware); re-exported here so existing imports keep working.
export { LANDING_LOCALES, LANDING_SLUGS } from "./landing-routes";
export type { LandingLocale } from "./landing-routes";

// The UI chrome (labels, hub copy) lives in the lightweight ./landing-ui module so
// client navigation can import it without the full guide registry; re-exported
// here so server pages keep a single import.
export { isLandingLocale, LANDING_UI } from "./landing-ui";
export type { LandingUi } from "./landing-ui";

export const dispatchNotice: Record<LandingLocale, string> = {
  "de-CH":
    "Planen Sie mindestens einen Tag für Druck und Postaufgabe ein. Die Zustellung dauert zusätzlich. episto garantiert keine Fristeinhaltung.",
  "fr-CH":
    "Prévoyez au moins un jour pour l’impression et le dépôt à la Poste, puis le délai de distribution. episto ne garantit pas le respect des délais.",
  "it-CH":
    "Calcoli almeno un giorno per la stampa e la consegna alla Posta, oltre al tempo di recapito. episto non garantisce il rispetto dei termini.",
};

// Server-only. Header navigation needs no guide-specific copy.
const GUIDE_ACTIONS: Record<LandingLocale, Record<string, string>> = {
  "de-CH": {
    "einschreiben-online": "Einschreiben vorbereiten",
    cancellation: "Kündigung verfassen",
    "beschwerde-schreiben": "Beschwerde verfassen",
    "mahnung-schreiben": "Mahnung verfassen",
    "einsprache-erheben": "Einsprache verfassen",
    "mietzins-senken": "Senkungsbegehren verfassen",
    "brief-an-behoerde": "Behördenbrief verfassen",
    "brief-online-versenden": "Brief vorbereiten",
    "nebenkostenabrechnung-pruefen": "Einwand verfassen",
    "rechtsvorschlag-erheben": "Rechtsvorschlag verfassen",
    "mietmangel-melden": "Mängelrüge verfassen",
    "arbeitszeugnis-korrigieren": "Korrektur verlangen",
  },
  "fr-CH": {
    "einschreiben-online": "Préparer le recommandé",
    cancellation: "Rédiger la résiliation",
    "beschwerde-schreiben": "Rédiger la réclamation",
    "mahnung-schreiben": "Rédiger le rappel",
    "einsprache-erheben": "Rédiger l’opposition",
    "mietzins-senken": "Demander une baisse",
    "brief-an-behoerde": "Écrire à l’autorité",
    "brief-online-versenden": "Préparer la lettre",
    "nebenkostenabrechnung-pruefen": "Contester le décompte",
    "rechtsvorschlag-erheben": "Rédiger l’opposition",
    "mietmangel-melden": "Signaler le défaut",
    "arbeitszeugnis-korrigieren": "Demander la correction",
  },
  "it-CH": {
    "einschreiben-online": "Preparare la raccomandata",
    cancellation: "Scrivere la disdetta",
    "beschwerde-schreiben": "Scrivere il reclamo",
    "mahnung-schreiben": "Scrivere il sollecito",
    "einsprache-erheben": "Scrivere l’opposizione",
    "mietzins-senken": "Chiedere la riduzione",
    "brief-an-behoerde": "Scrivere all’autorità",
    "brief-online-versenden": "Preparare la lettera",
    "nebenkostenabrechnung-pruefen": "Contestare il conteggio",
    "rechtsvorschlag-erheben": "Scrivere l’opposizione",
    "mietmangel-melden": "Segnalare il difetto",
    "arbeitszeugnis-korrigieren": "Chiedere la correzione",
  },
};

export function guideAction(locale: LandingLocale, slug: string) {
  const key = slug.endsWith("-kuendigen") ? "cancellation" : slug;
  return GUIDE_ACTIONS[locale][key];
}

const LANDING_CONTENT: Record<LandingLocale, LandingPage[]> = {
  "de-CH": DE_LANDING_PAGES,
  "fr-CH": FR_LANDING_PAGES,
  "it-CH": IT_LANDING_PAGES,
};

export function getLandingPages(locale: LandingLocale): LandingPage[] {
  return LANDING_CONTENT[locale];
}

export function getLandingPage(locale: string, slug: string): LandingPage | undefined {
  if (!isLandingLocale(locale)) return undefined;
  return LANDING_CONTENT[locale].find((page) => page.slug === slug);
}
