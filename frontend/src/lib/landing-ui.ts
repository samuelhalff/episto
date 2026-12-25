import type { LandingLocale } from "./landing-routes";

// Localized UI chrome for the landing template + hub.
export interface LandingUi {
  breadcrumbHome: string;
  breadcrumbHub: string;
  quickAnswerLabel: string;
  ctaLabel: string;
  stepsEyebrow: string;
  stepsTitle: string;
  checklistEyebrow: string;
  checklistTitle: string;
  notesEyebrow: string;
  notesTitle: string;
  sampleLabel: string;
  faqTitle: string;
  relatedEyebrow: string;
  relatedTitle: string;
  disclaimer: string;
  ctaBandTitle: string;
  ctaBandBody: string;
  hubEyebrow: string;
  hubTitle: string;
  hubIntro: string;
  hubMetaTitle: string;
  hubMetaDescription: string;
  hubGuidesTitle: string;
  /** Accessible name of the hub's topic shortcuts. */
  hubJumpLabel: string;
  popularEyebrow: string;
  popularTitle: string;
  /** Accessible name of the breadcrumb navigation. */
  breadcrumbLabel: string;
  /**
   * Guides whose letter the user must sign and send themselves (see
   * SELF_SEND_SLUGS): the CTA explains how to sign validly instead of opening
   * the episto send flow.
   */
  selfSendCtaLabel: string;
  selfSendBandTitle: string;
  selfSendBandBody: string;
}

export const LANDING_UI: Record<LandingLocale, LandingUi> = {
  "en-CH": {
    breadcrumbHome: "Home",
    breadcrumbHub: "Templates",
    quickAnswerLabel: "At a glance",
    ctaLabel: "Write a letter",
    stepsEyebrow: "How it works",
    stepsTitle: "Step by step",
    checklistEyebrow: "What to include",
    checklistTitle: "Letter checklist",
    notesEyebrow: "In Switzerland",
    notesTitle: "What to check",
    sampleLabel: "Sample wording",
    faqTitle: "Frequently asked questions",
    relatedEyebrow: "More help",
    relatedTitle: "Related letters",
    disclaimer:
      "This guide provides general information for Switzerland. For legal advice about your situation, consult a qualified adviser. Check your contract and applicable law.",
    ctaBandTitle: "Ready to write your letter?",
    ctaBandBody:
      "Describe your situation, check the draft and choose standard or registered delivery.",
    hubEyebrow: "Templates and guides",
    hubTitle: "Letter templates for Switzerland",
    hubIntro:
      "Choose a topic to see what to include, which deadlines to check and how to send your letter.",
    hubMetaTitle: "Swiss letter templates and writing guides | episto",
    hubMetaDescription:
      "Find Swiss letter templates for cancellations, complaints, objections and payment reminders. Check what to include and how to send each letter.",
    hubGuidesTitle: "Delivery guides",
    hubJumpLabel: "Browse by topic",
    popularEyebrow: "Common requests",
    popularTitle: "Popular templates",
    breadcrumbLabel: "Breadcrumbs",
    selfSendCtaLabel: "Check signature requirements",
    selfSendBandTitle: "Sign and send this notice yourself",
    selfSendBandBody:
      "A residential lease termination needs a handwritten signature on paper or a qualified electronic signature with a qualified timestamp. A printed signature is not sufficient.",
  },
  "de-CH": {
    breadcrumbHome: "Start",
    breadcrumbHub: "Vorlagen",
    quickAnswerLabel: "Kurz erklärt",
    ctaLabel: "Brief verfassen",
    stepsEyebrow: "So funktioniert es",
    stepsTitle: "In wenigen Schritten erledigt",
    checklistEyebrow: "Das gehört in den Brief",
    checklistTitle: "Checkliste",
    notesEyebrow: "Wichtig in der Schweiz",
    notesTitle: "Gut zu wissen",
    sampleLabel: "Beispielformulierung",
    faqTitle: "Häufige Fragen",
    relatedEyebrow: "Auch hilfreich",
    relatedTitle: "Verwandte Briefe",
    disclaimer:
      "Dieser Text bietet allgemeine Informationen zu einem Anliegen in der Schweiz und ist keine Rechtsberatung. Massgebend sind Ihr Vertrag und die geltenden gesetzlichen Bestimmungen.",
    ctaBandTitle: "Bereit, Ihren Brief zu verfassen?",
    ctaBandBody:
      "Beschreiben Sie Ihr Anliegen – episto schreibt den Brief und versendet ihn, auf Wunsch als Einschreiben.",
    hubEyebrow: "Vorlagen & Anleitungen",
    hubTitle: "Offizielle Briefe schreiben – mit Schweizer Fristen",
    hubIntro:
      "Wählen Sie Ihr Anliegen. Die Anleitung zeigt, welche Angaben, Fristen und Formvorschriften wichtig sind.",
    hubMetaTitle: "Vorlagen & Anleitungen für offizielle Briefe | episto",
    hubMetaDescription:
      "Anleitungen für Kündigungen, Beschwerden, Einsprachen und mehr – mit Schweizer Fristen und Formvorschriften. Brief schreiben lassen und versenden mit episto.",
    hubGuidesTitle: "So funktioniert der Versand",
    hubJumpLabel: "Nach Thema",
    popularEyebrow: "Beliebt",
    popularTitle: "Beliebte Vorlagen",
    breadcrumbLabel: "Navigationspfad",
    selfSendCtaLabel: "So unterschreiben Sie gültig",
    selfSendBandTitle: "Diese Kündigung senden Sie selbst",
    selfSendBandBody:
      "Eine Wohnungskündigung braucht Ihre eigenhändige Unterschrift auf Papier oder eine qualifizierte elektronische Signatur mit qualifiziertem Zeitstempel. Die Seite zu den Unterschriften erklärt, wann welche Form gilt.",
  },
  "fr-CH": {
    breadcrumbHome: "Accueil",
    breadcrumbHub: "Modèles",
    quickAnswerLabel: "En bref",
    ctaLabel: "Rédiger la lettre",
    stepsEyebrow: "Comment ça marche",
    stepsTitle: "En quelques étapes",
    checklistEyebrow: "À inclure dans la lettre",
    checklistTitle: "Checklist",
    notesEyebrow: "Important en Suisse",
    notesTitle: "Bon à savoir",
    sampleLabel: "Exemple de formulation",
    faqTitle: "Questions fréquentes",
    relatedEyebrow: "Également utile",
    relatedTitle: "Lettres similaires",
    disclaimer:
      "Ce texte fournit des informations générales sur une démarche en Suisse et ne constitue pas un conseil juridique. Votre contrat et les dispositions légales en vigueur font foi.",
    ctaBandTitle: "Prêt à rédiger votre lettre ?",
    ctaBandBody:
      "Décrivez votre demande – episto rédige la lettre et l'envoie, en recommandé si vous le souhaitez.",
    hubEyebrow: "Modèles & guides",
    hubTitle: "Rédiger des lettres officielles – avec les délais suisses",
    hubIntro:
      "Choisissez votre démarche pour connaître les informations à inclure, les délais et la forme à respecter.",
    hubMetaTitle: "Modèles & guides pour lettres officielles | episto",
    hubMetaDescription:
      "Guides pour résiliations, réclamations, oppositions et plus – avec les délais et formes suisses. Faites rédiger et envoyer votre lettre avec episto.",
    hubGuidesTitle: "Comment fonctionne l’envoi",
    hubJumpLabel: "Par thème",
    popularEyebrow: "Populaire",
    popularTitle: "Modèles populaires",
    breadcrumbLabel: "Fil d’Ariane",
    selfSendCtaLabel: "Comment signer valablement",
    selfSendBandTitle: "Cette résiliation, vous l’envoyez vous-même",
    selfSendBandBody:
      "Une résiliation de logement exige votre signature manuscrite sur papier ou une signature électronique qualifiée avec horodatage qualifié. La page sur les signatures explique quelle forme s’applique et quand.",
  },
  "it-CH": {
    breadcrumbHome: "Home",
    breadcrumbHub: "Modelli",
    quickAnswerLabel: "In breve",
    ctaLabel: "Scrivere la lettera",
    stepsEyebrow: "Come funziona",
    stepsTitle: "In pochi passi",
    checklistEyebrow: "Cosa mettere nella lettera",
    checklistTitle: "Checklist",
    notesEyebrow: "Importante in Svizzera",
    notesTitle: "Da sapere",
    sampleLabel: "Esempio di testo",
    faqTitle: "Domande frequenti",
    relatedEyebrow: "Utile anche",
    relatedTitle: "Lettere correlate",
    disclaimer:
      "Questo testo offre informazioni generali su una pratica in Svizzera e non costituisce una consulenza legale. Fanno fede il Suo contratto e le disposizioni di legge vigenti.",
    ctaBandTitle: "Pronto a scrivere la Sua lettera?",
    ctaBandBody:
      "Descriva la Sua richiesta – episto scrive la lettera e la invia, se desidera come raccomandata.",
    hubEyebrow: "Modelli e guide",
    hubTitle: "Scrivere lettere ufficiali – con i termini svizzeri",
    hubIntro:
      "Scelga la Sua pratica per conoscere i dati da includere, i termini e i requisiti di forma.",
    hubMetaTitle: "Modelli e guide per lettere ufficiali | episto",
    hubMetaDescription:
      "Guide per disdette, reclami, opposizioni e altro – con termini e forme svizzere. Faccia scrivere e inviare la Sua lettera con episto.",
    hubGuidesTitle: "Come funziona la spedizione",
    hubJumpLabel: "Per tema",
    popularEyebrow: "Popolari",
    popularTitle: "Modelli popolari",
    breadcrumbLabel: "Percorso di navigazione",
    selfSendCtaLabel: "Come firmare validamente",
    selfSendBandTitle: "Questa disdetta la invia Lei stesso",
    selfSendBandBody:
      "La disdetta di un'abitazione richiede la Sua firma autografa su carta o una firma elettronica qualificata con marca temporale qualificata. La pagina sulle firme spiega quale forma vale e quando.",
  },
};
