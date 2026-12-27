import {
  isLetterJourneyFaqId,
  letterJourneyFaqKey,
  type LetterJourneyFaqId,
} from "@/lib/letter-journey";

export const HELP_FAQ_IDS = [
  "writing",
  "dispatchTiming",
  "tracking",
  "postHandoff",
  "paymentTiming",
  "refunds",
  "priceCoverage",
  "editingAfterCheckout",
  "attachments",
  "guestCheckout",
  "privacyRetention",
  "addressOrDeliveryIssues",
] as const;

export const PRICING_FAQ_IDS = [
  "paymentTiming",
  "priceCoverage",
  "dispatchTiming",
  "editingAfterCheckout",
] as const;

export const HOME_FAQ_IDS = [
  "paymentTiming",
  "dispatchTiming",
  "tracking",
  "priceCoverage",
] as const;

export interface MarketingFaqItem {
  id: (typeof HELP_FAQ_IDS)[number];
  question: string;
  answer: string;
}

/** Translator over the ROOT message namespace (keys like "help.faq1q"). */
export type Translate = (key: string) => string;

// Questions about payment, dispatch, tracking and who posts the letter are
// answered by the shared letter journey (lib/letter-journey.ts), never here.
type HelpOnlyFaqId = Exclude<(typeof HELP_FAQ_IDS)[number], LetterJourneyFaqId>;

const HELP_FAQ_KEYS: Record<HelpOnlyFaqId, { question: string; answer: string }> = {
  writing: { question: "help.faq1q", answer: "help.faq1a" },
  refunds: { question: "help.faq6q", answer: "help.faq6a" },
  priceCoverage: { question: "help.faq7q", answer: "help.faq7a" },
  editingAfterCheckout: { question: "help.faq8q", answer: "help.faq8a" },
  attachments: { question: "help.faq9q", answer: "help.faq9a" },
  guestCheckout: { question: "help.faq10q", answer: "help.faq10a" },
  privacyRetention: { question: "help.faq11q", answer: "help.faq11a" },
  addressOrDeliveryIssues: { question: "help.faq12q", answer: "help.faq12a" },
};

export function getFaqMessageKeys(id: (typeof HELP_FAQ_IDS)[number]): {
  question: string;
  answer: string;
} {
  if (isLetterJourneyFaqId(id)) {
    return {
      question: letterJourneyFaqKey(id, "question"),
      answer: letterJourneyFaqKey(id, "answer"),
    };
  }
  return HELP_FAQ_KEYS[id];
}

function buildFaqs(
  ids: readonly (typeof HELP_FAQ_IDS)[number][],
  t: Translate,
): MarketingFaqItem[] {
  return ids.map((id) => {
    const keys = getFaqMessageKeys(id);
    return { id, question: t(keys.question), answer: t(keys.answer) };
  });
}

export function buildHelpFaqs(t: Translate): MarketingFaqItem[] {
  return buildFaqs(HELP_FAQ_IDS, t);
}

export function buildHomeFaqs(t: Translate): MarketingFaqItem[] {
  return buildFaqs(HOME_FAQ_IDS, t);
}

export function buildPricingFaqs(t: Translate): MarketingFaqItem[] {
  return buildFaqs(PRICING_FAQ_IDS, t);
}
