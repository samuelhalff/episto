/**
 * llms.txt, generated so the AI profile states the same tariff as the pages.
 *
 * The profile text lives here (formerly public/llms.txt); only the pricing
 * bullet is generated, from the same derived facts as the visible price
 * blocks and JSON-LD offers. Without trustworthy facts it falls back to the
 * amount-free sentence. Served by app/llms.txt/route.ts.
 */
import { describeDeliveryPrice } from "./pricing-copy";
import { formatChf, type PricingFacts } from "./pricing-facts";

const LLMS_TEMPLATE = `# episto

> episto is a Swiss service for writing and sending formal letters. You describe your situation, episto drafts a formal letter that you review and edit, and episto submits it through ePost (KLARA), which prints it and hands it to Swiss Post for delivery (standard or registered mail) anywhere in Switzerland. No account, printer, stamps or trip to the post office is needed. episto is not a law firm: it does not check legal form, deadlines or outcomes for you. Pricing is per letter with postage included, shown in full before payment.

## Key facts
- Coverage: recipient addresses in Switzerland; interface in German, French, Italian and English (de-CH, fr-CH, it-CH, en-CH).
- Fulfilment: episto prepares the letter and submits it through ePost (KLARA); ePost prints and posts it, Swiss Post delivers it. episto does not run its own print or delivery network.
- Common uses: cancelling a subscription, insurance, gym, phone contract or lease; filing a complaint; raising an objection (Einsprache); sending a payment reminder (Mahnung); writing to an authority; sending registered mail online.
- Records: every letter gets an ePost reference and episto's dispatch statement (submission date and content); registered mail adds the Swiss Post tracking number when ePost provides it. Delivery status is shown only by Swiss Post tracking; episto confirms no delivery and guarantees no deadline.
{{PRICING}}
- Payment: card, TWINT and supported wallets (Apple Pay, Google Pay); VAT (8.1%) included, receipt issued by email.
- Operator: West Bay SA, Genthod (Geneva), Switzerland — UID/VAT CHE-107.892.984 MWST.

## How your letter is sent
What happens after you write your letter, step by step, and what you receive at each stage.

1. You write the draft: Describe your situation. episto proposes a letter that you can edit freely.
2. You check the letter: Check the text, addresses and attachments in the preview, then choose a typed or drawn signature and standard or registered mail. When you continue to payment, episto fixes this version and creates the PDF that will be sent; the exact price follows from it.
3. You pay: You see the full price including postage and pay by card, TWINT or a supported wallet. The payment is taken at checkout. If ePost does not accept the letter, the amount is refunded automatically.
4. We submit the letter to ePost: After payment, episto submits the PDF through the ePost (KLARA) interface. You get an email once the letter has been submitted.
5. ePost prints and posts it: Once ePost accepts the letter, you get an email with the ePost reference and episto's dispatch statement (PDF). ePost prints and envelopes the letter and hands it to Swiss Post. This takes at least one day.
6. Swiss Post delivers it: Swiss Post delivers the letter within Switzerland. episto receives no delivery confirmation and does not promise a delivery date or that a deadline will be met.

### What you receive as a record
- Standard letter: An ePost reference and episto's dispatch statement showing the submission date. Standard letters have no tracking.
- Registered letter: In addition, the Swiss Post tracking number as soon as ePost provides it, with a link to Swiss Post tracking.
- Delivery: Only Swiss Post shows whether and when the letter was delivered, for registered mail in its tracking. episto's dispatch statement records submission and content, not delivery.

## Guides and templates
Letter guides with general legal context (with links to the statutes on Fedlex where they cite the law), checklists and a prefilled draft. They are general information, not legal advice. Hubs:
- [Vorlagen & Ratgeber (DE)](https://episto.ch/de-CH/vorlagen)
- [Modèles & guides (FR)](https://episto.ch/fr-CH/vorlagen)
- [Modelli e guide (IT)](https://episto.ch/it-CH/vorlagen)

Popular guides (German URLs; French and Italian versions exist under the same slugs at /fr-CH/ and /it-CH/):
- [Wohnung kündigen](https://episto.ch/de-CH/vorlagen/wohnung-kuendigen)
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

export function buildLlmsTxt(facts: PricingFacts | null): string {
  return LLMS_TEMPLATE.replace("{{PRICING}}", buildLlmsPricingSection(facts));
}
