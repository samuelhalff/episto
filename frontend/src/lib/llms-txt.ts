/**
 * llms.txt, generated so the AI profile states the same tariff as the pages.
 *
 * The profile text lives here (formerly public/llms.txt); the letter journey
 * comes from the English messages and the pricing bullet is generated, from the same derived facts as the visible price
 * blocks and JSON-LD offers. Without trustworthy facts it falls back to the
 * amount-free sentence. Served by app/llms.txt/route.ts.
 */
import enCH from "../messages/en-CH.json";
import { buildLetterJourney, renderLetterJourneyMarkdown } from "./letter-journey";
import { describeDeliveryPrice } from "./pricing-copy";
import { formatChf, type PricingFacts } from "./pricing-facts";

const LLMS_TEMPLATE = `# episto

> episto is a Swiss service for writing and sending formal letters. You describe your situation, episto drafts a clear, formal letter in Swiss format that you review, edit and approve, and episto submits it through ePost (KLARA), which prints it and hands it to Swiss Post for delivery (standard or registered mail) anywhere in Switzerland. No account, printer, stamps or trip to the post office is needed. episto is not a law firm: it does not check legal form, deadlines or outcomes for you. Pricing is per letter with postage included, shown in full before payment.

## Key facts
- Coverage: recipient addresses in Switzerland; interface in German, French, Italian and English (de-CH, fr-CH, it-CH, en-CH).
- Fulfilment: episto prepares the letter and submits it through ePost (KLARA); ePost prints it in Switzerland and posts it, Swiss Post delivers it. episto does not run its own print or delivery network.
- Common uses: cancelling a subscription, insurance, gym or phone contract; filing a complaint; drafting an objection (Einsprache) after checking signature requirements; sending a payment reminder (Mahnung); writing to an authority; sending registered mail online.
- Records: every letter accepted by ePost gets an ePost reference and episto's dispatch statement (submission date and content); registered mail adds the Swiss Post tracking number if ePost reports it with its acceptance of the letter. Swiss Post provides proof of delivery for registered mail. Delivery status is shown only by Swiss Post tracking; episto confirms no delivery and guarantees no deadline.
{{PRICING}}
- Payment: card, TWINT and supported wallets (Apple Pay, Google Pay); VAT (8.1%) included, receipt issued by email.
- Operator: West Bay SA, Genthod (Geneva), Switzerland — UID/VAT CHE-107.892.984 MWST.

{{JOURNEY}}

## Start a letter
Open the composer directly in [German](https://episto.ch/de-CH/draft/new), [French](https://episto.ch/fr-CH/draft/new), [Italian](https://episto.ch/it-CH/draft/new) or [English](https://episto.ch/en-CH/draft/new).

## Guides and templates
Letter guides with Swiss deadlines, general legal context (with links to the statutes on Fedlex where they cite the law), checklists and prefilled drafts for eligible templates. They are general information, not legal advice. Hubs:
- [Vorlagen & Ratgeber (DE)](https://episto.ch/de-CH/vorlagen)
- [Modèles & guides (FR)](https://episto.ch/fr-CH/vorlagen)
- [Modelli e guide (IT)](https://episto.ch/it-CH/vorlagen)
- [Templates and guides (EN)](https://episto.ch/en-CH/vorlagen)

Popular guides (German URLs, with the same slugs under /fr-CH/, /it-CH/ and /en-CH/):
- [Einschreiben online senden](https://episto.ch/de-CH/vorlagen/einschreiben-online)
- [Krankenkasse kündigen](https://episto.ch/de-CH/vorlagen/krankenkasse-kuendigen)
- [Abo kündigen](https://episto.ch/de-CH/vorlagen/abo-kuendigen)
- [Arbeitsvertrag kündigen](https://episto.ch/de-CH/vorlagen/arbeitsvertrag-kuendigen)
- [Versicherung kündigen](https://episto.ch/de-CH/vorlagen/versicherung-kuendigen)
- [Handyabo kündigen](https://episto.ch/de-CH/vorlagen/handyabo-kuendigen)
- [Fitnessabo kündigen](https://episto.ch/de-CH/vorlagen/fitnessabo-kuendigen)
- [Beschwerde schreiben](https://episto.ch/de-CH/vorlagen/beschwerde-schreiben)
- [Mahnung schreiben](https://episto.ch/de-CH/vorlagen/mahnung-schreiben)
- [Einsprache erheben](https://episto.ch/de-CH/vorlagen/einsprache-erheben)
- [Mietzins senken](https://episto.ch/de-CH/vorlagen/mietzins-senken)
- [Brief an eine Behörde](https://episto.ch/de-CH/vorlagen/brief-an-behoerde)
- [Brief online versenden](https://episto.ch/de-CH/vorlagen/brief-online-versenden)
- [Nebenkostenabrechnung prüfen](https://episto.ch/de-CH/vorlagen/nebenkostenabrechnung-pruefen)
- [Rechtsvorschlag erheben](https://episto.ch/de-CH/vorlagen/rechtsvorschlag-erheben)
- [Mietmangel melden](https://episto.ch/de-CH/vorlagen/mietmangel-melden)
- [Arbeitszeugnis korrigieren lassen](https://episto.ch/de-CH/vorlagen/arbeitszeugnis-korrigieren)
- [Wohnung kündigen](https://episto.ch/de-CH/vorlagen/wohnung-kuendigen): drafting help only. A tenant's termination of a residential lease must be signed by hand on paper or with a qualified electronic signature with a qualified timestamp (Art. 266l and 14 CO); one sent through episto carries a printed signature and is void (Art. 266o CO).

## Main pages
- [How it works (EN)](https://episto.ch/en-CH)
- [Pricing](https://episto.ch/en-CH/pricing)
- [Help & FAQ](https://episto.ch/en-CH/help)
- [Signature requirements](https://episto.ch/en-CH/signature-requirements)

## Legal
- [Terms of service](https://episto.ch/en-CH/terms)
- [Privacy policy](https://episto.ch/en-CH/privacy)
- [Imprint](https://episto.ch/en-CH/imprint)

## Sitemap
- [XML sitemap](https://episto.ch/sitemap.xml)
`;

const PRICING_FALLBACK =
  "- Pricing: a single per-letter price that already includes drafting, printing and Swiss Post postage (standard or registered). The exact amount depends on page count and delivery type and is always shown before payment — current prices at https://episto.ch/en-CH/pricing";

export function buildLlmsPricingSection(facts: PricingFacts | null): string {
  if (!facts) return PRICING_FALLBACK;
  const includes = facts.vatIncluded
    ? "drafting, printing, Swiss Post postage and VAT"
    : "drafting, printing and Swiss Post postage (VAT excluded)";
  const row = (label: string, kind: "standard" | "registered") => {
    const delivery = facts[kind];
    return `  - ${label}: ${describeDeliveryPrice("en-CH", delivery)} (${formatChf(
      delivery.maxPagesCents,
    )} for ${delivery.maxPages} pages).`;
  };
  return [
    `- Pricing: a single per-letter price that already includes ${includes}. Current tariff, from the provider rate matrix synced on ${facts.syncedOn}:`,
    row("Standard letter", "standard"),
    row("Registered letter", "registered"),
    "  The exact amount for a given letter is always shown before payment — https://episto.ch/en-CH/pricing",
  ].join("\n");
}

/**
 * The letter journey, rendered from the English `letterJourney` messages: the
 * same text the pages show, never a second copy that could drift.
 */
export function buildLlmsJourneySection(): string {
  const messages = enCH.letterJourney as unknown as Record<string, unknown>;
  const lookup = (key: string): string => {
    const value = key
      .split(".")
      .reduce<unknown>(
        (node, segment) =>
          node && typeof node === "object" ? (node as Record<string, unknown>)[segment] : undefined,
        messages,
      );
    if (typeof value !== "string") throw new Error(`Missing letterJourney message: ${key}`);
    return value;
  };
  return renderLetterJourneyMarkdown(buildLetterJourney(lookup));
}

export function buildLlmsTxt(facts: PricingFacts | null): string {
  return LLMS_TEMPLATE.replace("{{PRICING}}", buildLlmsPricingSection(facts)).replace(
    "{{JOURNEY}}",
    buildLlmsJourneySection(),
  );
}
