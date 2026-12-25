import type { TemplateIntake } from "./types";

export const EN_TEMPLATE_INTAKE: Record<string, TemplateIntake> = {
  "wohnung-kuendigen": {
    title: "End a residential lease",
    prepare: [
      "Your signed lease",
      "The property address",
      "Names of all tenants",
      "The intended move-out date",
    ],
  },
  "krankenkasse-kuendigen": {
    title: "Switch basic health insurers",
    prepare: [
      "Your insurance card",
      "The latest premium notice",
      "Details of the new basic insurer",
    ],
  },
  "abo-kuendigen": {
    title: "Cancel a subscription",
    prepare: ["A recent invoice", "The subscription terms", "Your customer number"],
  },
  "arbeitsvertrag-kuendigen": {
    title: "Resign from a job",
    prepare: [
      "The employment contract",
      "The employer’s contact details",
      "Your intended last day",
    ],
  },
  "versicherung-kuendigen": {
    title: "Cancel an insurance policy",
    prepare: [
      "The policy schedule",
      "Your latest premium letter",
      "Dates of any replacement cover",
    ],
  },
  "handyabo-kuendigen": {
    title: "Cancel a mobile phone plan",
    prepare: [
      "Your mobile bill",
      "The plan agreement",
      "Any number transfer instructions",
    ],
  },
  "fitnessabo-kuendigen": {
    title: "Cancel a gym membership",
    prepare: [
      "The membership agreement",
      "Your membership card",
      "The most recent renewal notice",
    ],
  },
  "beschwerde-schreiben": {
    title: "Write a complaint letter",
    prepare: [
      "Order or invoice number",
      "Dates of previous contacts",
      "Photos or records of the problem",
      "The outcome you want",
    ],
  },
  "mahnung-schreiben": {
    title: "Send a payment reminder",
    prepare: [
      "An invoice copy",
      "The latest payment records",
      "Your payment instructions",
    ],
  },
  "einsprache-erheben": {
    title: "Object to a decision",
    prepare: [
      "The complete decision",
      "The date you received it",
      "Evidence for the requested change",
    ],
  },
  "mietzins-senken": {
    title: "Request a rent reduction",
    prepare: [
      "Your lease",
      "The latest rent adjustment",
      "The reference rate used for your rent",
    ],
  },
  "brief-an-behoerde": {
    title: "Write to a Swiss public authority",
    prepare: [
      "The latest official correspondence",
      "Office and department address",
      "Any file reference",
      "Supporting records",
    ],
  },
  "nebenkostenabrechnung-pruefen": {
    title: "Check a Swiss service charge statement",
    prepare: ["Your lease", "The annual statement", "Your advance payment records"],
  },
  "rechtsvorschlag-erheben": {
    title: "Object to a Swiss payment order",
    prepare: ["The payment order", "When it was served", "The exact amount you dispute"],
  },
  "mietmangel-melden": {
    title: "Report a defect in a rented home",
    prepare: [
      "Property address",
      "Notes and dates",
      "Photos of the affected area",
      "Previous repair requests",
    ],
  },
  "arbeitszeugnis-korrigieren": {
    title: "Correct a Swiss employment reference",
    prepare: [
      "The employment certificate",
      "Your contract or job description",
      "Relevant performance reviews",
    ],
  },
};
