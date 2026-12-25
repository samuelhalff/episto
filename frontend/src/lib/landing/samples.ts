import type { LandingLocale } from "../landing-routes";

const samples: Record<string, Record<LandingLocale, string>> = {
  "abo-kuendigen": {
    "de-CH":
      "Hiermit kündige ich mein Abonnement [Kundennummer] auf den nächstmöglichen Termin. Bitte bestätigen Sie mir das Vertragsende schriftlich.",
    "fr-CH":
      "Je résilie mon abonnement [numéro de client] à la prochaine échéance possible. Merci de me confirmer par écrit la date de fin du contrat.",
    "it-CH":
      "Disdico il mio abbonamento [numero cliente] per la prima scadenza utile. Vi chiedo di confermarmi per iscritto la data di fine contratto.",
    "en-CH":
      "Please cancel my subscription [customer number] at the earliest date allowed under the contract. Please confirm the end date in writing.",
  },
  "beschwerde-schreiben": {
    "de-CH":
      "Die Rechnung [Nummer] enthält den Posten [Bezeichnung] zweimal. Bitte prüfen Sie die Doppelbelastung und senden Sie mir eine korrigierte Rechnung.",
    "fr-CH":
      "La facture [numéro] comporte deux fois la ligne [libellé]. Merci de vérifier ce doublon et de me faire parvenir une facture corrigée.",
    "it-CH":
      "Nella fattura [numero] la voce [descrizione] compare due volte. Vi chiedo di verificare il doppio addebito e di inviarmi la fattura corretta.",
    "en-CH":
      "Invoice [number] lists [item] twice. Please check the duplicate charge and send me a corrected invoice.",
  },
  "einsprache-erheben": {
    "de-CH":
      "Gegen den Entscheid vom [Datum] mit dem Aktenzeichen [Referenz] erhebe ich Einsprache. Ich beantrage [Änderung], weil [Begründung]. Dies belegt [Beilage].",
    "fr-CH":
      "Je fais opposition à la décision du [date], référence [dossier]. Je demande [modification] pour le motif suivant [motif], comme le montre [pièce jointe].",
    "it-CH":
      "Presento opposizione contro la decisione del [data], riferimento [incarto]. Chiedo [modifica] perché [motivo], come risulta da [allegato].",
    "en-CH":
      "I object to the decision dated [date], reference [case number]. I request [change] because [reason], as shown in [supporting document].",
  },
  "mahnung-schreiben": {
    "de-CH":
      "Zur Rechnung [Nummer] ist noch ein Betrag von [Betrag] offen. Bitte überweisen Sie ihn bis zum [Datum].",
    "fr-CH":
      "Le solde de [montant] de la facture [numéro] reste impayé. Merci de le régler d’ici au [date].",
    "it-CH":
      "Il saldo di [importo] della fattura [numero] risulta ancora aperto. La prego di versarlo entro il [data].",
    "en-CH":
      "The balance of [amount] on invoice [number] is still outstanding. Please arrange payment by [date].",
  },
  "brief-an-behoerde": {
    "de-CH":
      "Zu meinem Gesuch vom [Datum], Aktenzeichen [Referenz], bitte ich um Auskunft zum Stand des Verfahrens. Fehlen noch Unterlagen?",
    "fr-CH":
      "Où en est ma demande du [date], référence [dossier] ? Merci de me préciser si je dois fournir d’autres documents.",
    "it-CH":
      "Chiedo informazioni sullo stato della mia domanda del [data], riferimento [incarto]. Occorrono altri documenti?",
    "en-CH":
      "Please update me on my application dated [date], reference [file number]. Do you need any further documents?",
  },
};

export function getLetterSample(slug: string, locale: LandingLocale) {
  return samples[slug]?.[locale];
}
