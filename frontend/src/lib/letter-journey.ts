/**
 * The one description of what happens to a letter, from draft to delivery.
 *
 * Every public surface (home, pricing, help + its FAQ JSON-LD, the guides,
 * llms.txt) reads the journey from here and from the `letterJourney` message
 * namespace, so no page can describe a different order or a stronger promise.
 *
 * The order mirrors what the code does today (traced 2026-12-25):
 * - review shows an on-screen preview; "continue to payment" freezes a
 *   snapshot and renders the dispatch PDF on the server (the user does not
 *   see that PDF before paying);
 * - checkout charges at once (Stripe automatic capture, see
 *   payment-checkout.routes.ts); a rejection by ePost refunds automatically
 *   (dispatch-settlement.ts);
 * - episto submits through ePost (KLARA oneAPI); on acceptance the customer
 *   gets the ePost reference, the dispatch statement PDF and, for registered
 *   mail, the Swiss Post tracking number when ePost returns one;
 * - ePost prints and posts, Swiss Post delivers; episto has no delivered state.
 * If any of that changes in code, change the copy here and in the messages.
 */

export const LETTER_JOURNEY_NAMESPACE = "letterJourney";

export const LETTER_JOURNEY_STEP_IDS = [
  "draft",
  "review",
  "pay",
  "submit",
  "accepted",
  "delivery",
] as const;

export const LETTER_JOURNEY_EVIDENCE_IDS = ["standard", "registered", "delivery"] as const;

export const LETTER_JOURNEY_FAQ_IDS = [
  "paymentTiming",
  "dispatchTiming",
  "tracking",
  "postHandoff",
] as const;

export type LetterJourneyFaqId = (typeof LETTER_JOURNEY_FAQ_IDS)[number];

/** Translator scoped to the `letterJourney` namespace. */
export type JourneyTranslate = (key: string) => string;

export interface LetterJourneyItem {
  id: string;
  title: string;
  body: string;
}

export interface LetterJourney {
  eyebrow: string;
  title: string;
  intro: string;
  steps: LetterJourneyItem[];
  evidenceTitle: string;
  evidence: LetterJourneyItem[];
}

export function buildLetterJourney(t: JourneyTranslate): LetterJourney {
  return {
    eyebrow: t("eyebrow"),
    title: t("title"),
    intro: t("intro"),
    steps: LETTER_JOURNEY_STEP_IDS.map((id) => ({
      id,
      title: t(`steps.${id}.title`),
      body: t(`steps.${id}.body`),
    })),
    evidenceTitle: t("evidenceTitle"),
    evidence: LETTER_JOURNEY_EVIDENCE_IDS.map((id) => ({
      id,
      title: t(`evidence.${id}.title`),
      body: t(`evidence.${id}.body`),
    })),
  };
}

export function isLetterJourneyFaqId(id: string): id is LetterJourneyFaqId {
  return (LETTER_JOURNEY_FAQ_IDS as readonly string[]).includes(id);
}

/** Message key (relative to the root namespace) for a journey FAQ field. */
export function letterJourneyFaqKey(
  id: LetterJourneyFaqId,
  field: "question" | "answer",
): string {
  return `${LETTER_JOURNEY_NAMESPACE}.faq.${id}.${field}`;
}

/**
 * Plain-text rendering used by llms.txt. A test checks that the published
 * file contains exactly this block for the English messages.
 */
export function renderLetterJourneyMarkdown(journey: LetterJourney): string {
  const steps = journey.steps.map(
    (step, index) => `${index + 1}. ${step.title}: ${step.body}`,
  );
  const evidence = journey.evidence.map((item) => `- ${item.title}: ${item.body}`);
  return [
    `## ${journey.title}`,
    journey.intro,
    "",
    ...steps,
    "",
    `### ${journey.evidenceTitle}`,
    ...evidence,
  ].join("\n");
}
