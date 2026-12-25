import type { LandingLocale } from "./landing-routes";

/**
 * First-person intake starters per drafting template, used to seed the draft
 * when a user arrives from a template CTA (?template=<slug>). Explicit strings
 * (not derived from the SEO h1) so the composer opens with a natural request
 * the assistant can act on. Only draft-template slugs appear here; service
 * guides never seed. English visitors can start a letter without a translated guide.
 */
export const DRAFT_STARTERS: Record<
  string,
  Record<LandingLocale, string> & { "en-CH"?: string }
> = {
  "wohnung-kuendigen": {
    "de-CH": "Ich möchte den Mietvertrag für meine Wohnung kündigen.",
    "fr-CH": "Je souhaite résilier le bail de mon appartement.",
    "it-CH": "Desidero disdire il contratto di locazione del mio appartamento.",
  },
  "krankenkasse-kuendigen": {
    "en-CH": "I want to cancel my basic health insurance.",
    "de-CH": "Ich möchte meine Krankenkasse (Grundversicherung) kündigen.",
    "fr-CH": "Je souhaite résilier mon assurance maladie de base.",
    "it-CH": "Desidero disdire la mia cassa malati (assicurazione di base).",
  },
  "abo-kuendigen": {
    "en-CH": "I want to cancel a subscription.",
    "de-CH": "Ich möchte ein Abo kündigen.",
    "fr-CH": "Je souhaite résilier un abonnement.",
    "it-CH": "Desidero disdire un abbonamento.",
  },
  "arbeitsvertrag-kuendigen": {
    "en-CH": "I want to terminate my employment contract.",
    "de-CH": "Ich möchte meinen Arbeitsvertrag kündigen.",
    "fr-CH": "Je souhaite résilier mon contrat de travail.",
    "it-CH": "Desidero disdire il mio contratto di lavoro.",
  },
  "versicherung-kuendigen": {
    "en-CH": "I want to cancel an insurance policy.",
    "de-CH": "Ich möchte eine Versicherung kündigen.",
    "fr-CH": "Je souhaite résilier une assurance.",
    "it-CH": "Desidero disdire un'assicurazione.",
  },
  "handyabo-kuendigen": {
    "en-CH": "I want to cancel my mobile phone subscription.",
    "de-CH": "Ich möchte mein Handy-Abo kündigen.",
    "fr-CH": "Je souhaite résilier mon abonnement de téléphonie mobile.",
    "it-CH": "Desidero disdire il mio abbonamento di telefonia mobile.",
  },
  "fitnessabo-kuendigen": {
    "en-CH": "I want to cancel my gym membership.",
    "de-CH": "Ich möchte mein Fitness-Abo kündigen.",
    "fr-CH": "Je souhaite résilier mon abonnement de fitness.",
    "it-CH": "Desidero disdire il mio abbonamento in palestra.",
  },
  "beschwerde-schreiben": {
    "en-CH": "I want to write a complaint.",
    "de-CH": "Ich möchte eine Beschwerde schreiben.",
    "fr-CH": "Je souhaite écrire une réclamation.",
    "it-CH": "Desidero scrivere un reclamo.",
  },
  "mahnung-schreiben": {
    "en-CH": "I want to send a reminder about an unpaid invoice.",
    "de-CH": "Ich möchte eine Mahnung für eine unbezahlte Rechnung schreiben.",
    "fr-CH": "Je souhaite envoyer un rappel pour une facture impayée.",
    "it-CH": "Desidero inviare un sollecito per una fattura non pagata.",
  },
  "einsprache-erheben": {
    "en-CH": "I want to file an objection to a decision.",
    "de-CH": "Ich möchte gegen einen Entscheid Einsprache erheben.",
    "fr-CH": "Je souhaite faire opposition à une décision.",
    "it-CH": "Desidero presentare opposizione a una decisione.",
  },
  "mietzins-senken": {
    "en-CH": "I want to request a rent reduction.",
    "de-CH": "Ich möchte eine Mietzinssenkung verlangen.",
    "fr-CH": "Je souhaite demander une baisse de loyer.",
    "it-CH": "Desidero chiedere una riduzione della pigione.",
  },
  "brief-an-behoerde": {
    "en-CH": "I want to write to a public authority.",
    "de-CH": "Ich möchte einen Brief an eine Behörde schreiben.",
    "fr-CH": "Je souhaite écrire une lettre à une autorité.",
    "it-CH": "Desidero scrivere una lettera a un'autorità.",
  },
  "nebenkostenabrechnung-pruefen": {
    "en-CH": "I want to dispute my service charge statement.",
    "de-CH": "Ich möchte meine Nebenkostenabrechnung anfechten.",
    "fr-CH": "Je souhaite contester mon décompte de charges.",
    "it-CH": "Desidero contestare il mio conteggio delle spese accessorie.",
  },
  "rechtsvorschlag-erheben": {
    "en-CH": "I want to object to a payment order.",
    "de-CH": "Ich möchte gegen einen Zahlungsbefehl Rechtsvorschlag erheben.",
    "fr-CH": "Je souhaite former opposition à un commandement de payer.",
    "it-CH": "Desidero interporre opposizione a un precetto esecutivo.",
  },
  "mietmangel-melden": {
    "en-CH": "I want to report a defect in my home to my landlord.",
    "de-CH": "Ich möchte meiner Vermieterschaft einen Mangel in der Wohnung melden.",
    "fr-CH": "Je souhaite signaler un défaut de mon logement au bailleur.",
    "it-CH": "Desidero segnalare al locatore un difetto dell’abitazione.",
  },
  "arbeitszeugnis-korrigieren": {
    "en-CH": "I want to request a correction to my employment reference.",
    "de-CH": "Ich möchte die Korrektur meines Arbeitszeugnisses verlangen.",
    "fr-CH": "Je souhaite demander la correction de mon certificat de travail.",
    "it-CH": "Desidero chiedere la correzione del mio certificato di lavoro.",
  },
};

export function getDraftStarter(slug: string, locale: string): string | null {
  return DRAFT_STARTERS[slug]?.[locale as LandingLocale | "en-CH"] ?? null;
}

/**
 * Whether `text` is still exactly a starter this template seeded — in any
 * locale, because the draft may have been seeded before the user switched
 * language, and a system-authored sentence is system-authored regardless of
 * which language it is in.
 */
export function isUntouchedDraftStarter(slug: string, text: string): boolean {
  const byLocale = DRAFT_STARTERS[slug];
  if (!byLocale) return false;
  return Object.values(byLocale).some((starter) => starter === text);
}
