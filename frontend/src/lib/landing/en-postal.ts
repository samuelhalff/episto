import type { LandingPage } from "./types";

export const MORE_GUIDES: LandingPage[] = [
  {
    slug: "brief-online-versenden",
    category: "Delivery",
    metaTitle: "Send a physical letter online in Switzerland",
    metaDescription:
      "Describe your request, review the letter and choose standard or registered delivery. ePost prints it and hands it to Swiss Post for delivery.",
    h1: "Send a letter online without a printer",
    quickAnswer:
      "episto drafts the letter from your description. Check the text and Swiss address, choose a delivery method and approve the preview. After payment, episto submits the letter to ePost for printing and handover to Swiss Post.",
    steps: [
      {
        title: "Draft and review",
        text: "Add the sender and recipient, then edit the text and check the preview.",
      },
      {
        title: "Select delivery",
        text: "Choose standard or registered mail. Confirm the total and pay before submission to ePost.",
      },
      {
        title: "Keep the confirmation",
        text: "After acceptance, keep the ePost reference and the dispatch statement. Allow at least one day for printing and posting, plus delivery time.",
      },
    ],
    checklist: [
      "Sender and recipient addresses",
      "Subject and final text",
      "Signature if appropriate",
      "One PDF attachment up to 5 MB if needed",
      "Delivery method",
    ],
    notes: [
      {
        title: "Recipients",
        body: "Use a complete address in Switzerland.",
      },
      {
        title: "Signature requirements",
        body: "A typed or drawn signature is printed. If you need a handwritten original, sign and send the letter yourself.",
      },
    ],
    faqs: [
      {
        question: "What does it cost?",
        answer:
          "The total depends on delivery method and page count. You see it before payment.",
        priceFacts: ["standard", "registered"],
      },
      {
        question: "Can I track a standard letter?",
        answer:
          "No. Standard delivery has a submission reference. Registered mail includes a tracking link if ePost reports a tracking number at acceptance.",
      },
    ],
    related: ["einschreiben-online", "brief-an-behoerde", "beschwerde-schreiben"],
  },
  {
    slug: "nebenkostenabrechnung-pruefen",
    category: "Renting",
    metaTitle: "Check a Swiss service charge statement",
    metaDescription:
      "Compare billed items with your lease and advance payments. Ask the landlord to explain disputed costs and provide access to supporting documents.",
    h1: "Query a rental service charge statement",
    quickAnswer:
      "Check the billing period, the costs agreed in your lease and the share allocated to your home. Identify the exact lines you dispute and request a breakdown and access to the relevant records.",
    steps: [
      {
        title: "Compare the figures",
        text: "Match advance payments to the statement and check the billing period.",
      },
      {
        title: "Identify unclear items",
        text: "List each charge, the amount and the reason for your query.",
      },
      {
        title: "Request the records",
        text: "Ask to inspect the invoices and allocation method and keep the reply.",
      },
    ],
    checklist: [
      "Property and statement period",
      "Items disputed and amounts",
      "Payments already made",
      "Request for records or correction",
    ],
    notes: [
      {
        title: "Billing method",
        body: "Check whether the lease provides for advance payments or a flat charge.",
      },
      {
        title: "Supporting records",
        body: "Refer to the specific costs in question when requesting access under Art. 257b CO.",
      },
    ],
    faqs: [
      {
        question: "What if the statement covers time before I moved in?",
        answer: "State your move-in date and ask how the period was allocated.",
      },
      {
        question: "What if an advance payment is missing?",
        answer: "Identify the date and amount and include the relevant proof of payment.",
      },
    ],
    related: ["mietzins-senken", "beschwerde-schreiben", "einschreiben-online"],
  },
  {
    slug: "rechtsvorschlag-erheben",
    category: "Debt enforcement",
    metaTitle: "Object to a Swiss payment order",
    metaDescription:
      "Dispute a payment order within 10 days of service. Identify the enforcement office and case number, and decide whether you dispute all or part of the claim.",
    h1: "Object to a debt enforcement payment order",
    quickAnswer:
      "If you dispute a payment order, you can object at service or within 10 days of service through the debt enforcement office. If you dispute only part of the claim, state the exact amount you dispute. Filing with the office is different from writing to the creditor.",
    steps: [
      {
        title: "Check the order",
        text: "Record the service date and enforcement number. Identify the office on the order.",
      },
      {
        title: "State the scope",
        text: "Make a clear objection. For a partial objection, you must state the exact disputed amount (Art. 74 para. 2 DEBA).",
      },
      {
        title: "File in time",
        text: "Allow at least one day after payment for printing and posting. If time is short, contact the office directly about filing in person.",
      },
    ],
    checklist: [
      "Enforcement number and office",
      "Service date",
      "Clear objection with the exact disputed amount for a partial objection",
      "Name, date and signature for a written objection",
    ],
    notes: [
      {
        title: "Timing",
        body: "The letter must reach the office or be handed to Swiss Post by the last day (Art. 31 DEBA and Art. 143 CPC). Submitting to ePost does not establish postal handover.",
      },
      {
        title: "Effect",
        body: "An objection provisionally stops enforcement of the disputed claim. It does not decide whether the debt exists.",
      },
    ],
    faqs: [
      {
        question: "Where do I object?",
        answer:
          "Object to the person serving the order or to the competent enforcement office within the applicable period. Keep a record.",
      },
      {
        question: "Can I use episto on the last day?",
        answer:
          "Allow at least one day for printing and posting. episto cannot guarantee the handover date. Ask the office directly about timely filing options.",
      },
    ],
    related: ["einsprache-erheben", "mahnung-schreiben", "brief-an-behoerde"],
  },
  {
    slug: "mietmangel-melden",
    category: "Renting",
    metaTitle: "Report a defect in a rented home",
    metaDescription:
      "Describe the problem, when it began and how it affects the property. Ask for repairs and suggest dates for access.",
    h1: "Ask your landlord to repair a defect",
    quickAnswer:
      "Notify the landlord or agent promptly. Identify the room and defect, record the first signs and describe the impact. Request a repair and propose a reasonable response date. For immediate damage, contact the responsible emergency service directly.",
    steps: [
      {
        title: "Document the defect",
        text: "Record the date, location and extent of the problem. Keep photographs.",
      },
      {
        title: "Ask for a repair",
        text: "Describe the work needed and how to arrange access.",
      },
      {
        title: "Record the response",
        text: "Keep all correspondence and note any inspection or repair dates.",
      },
    ],
    checklist: [
      "Address and location of the defect",
      "Date first noticed and effects",
      "Request for repair and reply date",
      "Contact for arranging access",
    ],
    notes: [
      {
        title: "Evidence",
        body: "Preserve the original photos and a dated record of changes.",
      },
      {
        title: "Further steps",
        body: "If the problem persists, check the remedies and requirements under Art. 259a CO before acting.",
      },
    ],
    faqs: [
      {
        question: "Should I include photos?",
        answer:
          "Relevant images can help explain the issue. Combine them into a single PDF up to 5 MB.",
      },
      {
        question: "What if the defect gets worse?",
        answer:
          "Alert the landlord promptly and document the change. Do not wait for a postal reply in an emergency.",
      },
    ],
    related: ["mietzins-senken", "nebenkostenabrechnung-pruefen", "wohnung-kuendigen"],
  },
  {
    slug: "arbeitszeugnis-korrigieren",
    category: "Employment",
    metaTitle: "Correct a Swiss employment reference",
    metaDescription:
      "Identify inaccurate wording in your employment certificate and propose a precise replacement supported by your records.",
    h1: "Ask for a correction to an employment reference",
    quickAnswer:
      "Quote each passage you want changed, explain the error and suggest accurate wording. If a responsibility is missing, identify the task and when you held it. Send the request to the employer with relevant records.",
    steps: [
      {
        title: "Check the certificate",
        text: "Compare the employment dates, role and duties with your contract and reviews.",
      },
      {
        title: "Propose changes",
        text: "Pair each disputed passage with a reason and replacement text.",
      },
      {
        title: "Request a revised copy",
        text: "Ask for a corrected certificate and a reply by a reasonable date.",
      },
    ],
    checklist: [
      "Employment period and role",
      "Date of the certificate",
      "Disputed passages and proposed corrections",
      "Supporting evidence and request for a revised copy",
    ],
    notes: [
      {
        title: "Scope",
        body: "Distinguish a full employment reference from a confirmation of employment under Art. 330a CO.",
      },
      {
        title: "Evidence",
        body: "Use dated records of duties or performance to support specific corrections.",
      },
    ],
    faqs: [
      {
        question: "How do I request a missing responsibility?",
        answer:
          "Name the responsibility and period and point to a job description or review that documents it.",
      },
      {
        question: "Should I rewrite the entire certificate?",
        answer:
          "Focus on the disputed passages so the employer can compare your request directly with the original.",
      },
    ],
    related: ["arbeitsvertrag-kuendigen", "beschwerde-schreiben", "brief-an-behoerde"],
  },
];
