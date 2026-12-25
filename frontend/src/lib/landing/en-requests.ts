import type { LandingPage } from "./types";

export const REQUEST_GUIDES: LandingPage[] = [
  {
    slug: "beschwerde-schreiben",
    category: "Complaints",
    metaTitle: "Write a complaint letter in Switzerland",
    metaDescription:
      "Explain what happened, identify the order or invoice and request a repair, replacement or refund. Include supporting documents with your complaint.",
    h1: "Write a complaint and ask for a specific remedy",
    quickAnswer:
      "Give the supplier enough information to find the transaction. Describe what went wrong in date order, refer to the evidence and say what would resolve the problem. Give a reasonable date for a reply.",
    steps: [
      {
        title: "Reconstruct the events",
        text: "Compare what you ordered with what arrived. Note previous contacts and any promises made.",
      },
      {
        title: "Ask for a remedy",
        text: "Specify what should change and by when. Refer to each supporting document in the text.",
      },
      {
        title: "Keep the exchange",
        text: "Save the letter, evidence and reply together for any follow-up.",
      },
    ],
    checklist: [
      "Order, contract or invoice reference",
      "Description of the problem with dates",
      "Remedy requested and reply date",
      "For episto, combine supporting documents and photos in one PDF up to 5 MB",
    ],
    notes: [
      {
        title: "Choosing the right route",
        body: "For an official decision, read its appeal instructions. A customer complaint may not protect an appeal deadline.",
      },
      {
        title: "If the supplier does not reply",
        body: "Check whether a sector-specific conciliation service can help and what prior correspondence it needs.",
      },
    ],
    faqs: [
      {
        question: "Can I include photos?",
        answer:
          "Yes. Combine the photos and supporting documents in a single PDF up to 5 MB before uploading.",
      },
      {
        question: "How should I describe a disputed charge?",
        answer:
          "Identify the invoice line, show the amount charged and explain the correction you request.",
      },
    ],
    related: ["einsprache-erheben", "mahnung-schreiben", "einschreiben-online"],
  },
  {
    slug: "mahnung-schreiben",
    category: "Payments",
    metaTitle: "Send a payment reminder in Switzerland",
    metaDescription:
      "Write a clear reminder with the invoice reference, unpaid balance, payment details and a date for payment. Check for recent payments before sending.",
    h1: "Request payment of an outstanding invoice",
    quickAnswer:
      "Check the outstanding balance against payments and credit notes. Name the invoice, set a clear payment date and include payment instructions. If the customer disputes the invoice, address that point before escalating.",
    steps: [
      {
        title: "Reconcile the account",
        text: "Check the original invoice, due date and any partial payments.",
      },
      {
        title: "State the balance",
        text: "Identify the service, invoice and outstanding amount. Include a payment reference.",
      },
      {
        title: "Set a follow-up date",
        text: "Ask for payment or a reply and review the account again before further action.",
      },
    ],
    checklist: [
      "Invoice reference and original due date",
      "Outstanding balance",
      "Payment details and requested payment date",
      "Contact for questions",
    ],
    notes: [
      {
        title: "Default",
        body: "Check when default begins in your circumstances under Art. 102 CO.",
      },
      {
        title: "Additional charges",
        body: "Check the basis for interest and fees separately before adding them.",
      },
    ],
    faqs: [
      {
        question: "Should I attach the original invoice?",
        answer:
          "A copy helps the recipient verify the balance. Make clear which sum remains due.",
      },
      {
        question: "What if payment has just arrived?",
        answer:
          "Check the account before sending. If only part was paid, update the balance and acknowledge the payment.",
      },
    ],
    related: ["einschreiben-online", "beschwerde-schreiben", "brief-online-versenden"],
  },
  {
    slug: "einsprache-erheben",
    category: "Objections",
    metaTitle: "Object to a decision in Switzerland",
    metaDescription:
      "Check the remedy, filing deadline and signature rules in the decision. State precisely what should change and support your reasons with evidence.",
    h1: "File an objection to a decision",
    quickAnswer:
      "Read the instructions on the decision first. Check whether an objection is available, where to file it and which deadline and form apply. Identify the decision, request a precise change and explain your reasons.",
    steps: [
      {
        title: "Read the instructions",
        text: "Record when the decision reached you. Check the competent authority, language and accepted filing method.",
      },
      {
        title: "Explain the requested change",
        text: "Quote the disputed finding, state the correction and refer to each supporting document.",
      },
      {
        title: "Check the filing route",
        text: "If an original signature is required, sign and send it yourself. Leave time for filing and keep evidence.",
      },
    ],
    checklist: [
      "Date, reference and name of the decision",
      "Specific change requested",
      "Reasons linked to evidence",
      "For episto, combine exhibits in a single PDF up to 5 MB",
      "Date and required signature",
    ],
    notes: [
      {
        title: "Form matters",
        body: "An ordinary letter may not qualify as a formal objection. Follow the instructions on the decision.",
      },
      {
        title: "Short deadlines",
        body: "If time is short, check the permitted filing options directly with the authority. Online payment is not postal filing.",
      },
    ],
    faqs: [
      {
        question: "Can I object to any decision this way?",
        answer:
          "No. The available remedy and filing method depend on the procedure. Read the instructions supplied with the decision.",
      },
      {
        question: "Is an invoice dispute the same thing?",
        answer:
          "An invoice dispute usually goes to the issuer. An official decision may require a formal remedy before a designated authority.",
      },
    ],
    related: ["brief-an-behoerde", "beschwerde-schreiben", "einschreiben-online"],
  },
  {
    slug: "mietzins-senken",
    category: "Renting",
    metaTitle: "Request a rent reduction in Switzerland",
    metaDescription:
      "Check the reference rate used for your rent, find the relevant lease date and write a reasoned request for a reduction.",
    h1: "Ask your landlord to review the rent",
    quickAnswer:
      "Find the reference rate used in the latest rent calculation and compare it with the current official rate. If you have grounds for a reduction, write to the landlord identifying the property, your calculation and the requested effective date.",
    steps: [
      {
        title: "Check the rent history",
        text: "Compare the lease and the most recent adjustment notice.",
      },
      {
        title: "Explain your request",
        text: "Identify the calculation basis and requested change in net rent.",
      },
      {
        title: "Follow up promptly",
        text: "Keep evidence of receipt and check the applicable procedure if the landlord refuses or does not respond.",
      },
    ],
    checklist: [
      "Property and lease details",
      "Current net rent and calculation basis",
      "Requested reduction and effective date",
      "Request for a written reply",
    ],
    notes: [
      {
        title: "Calculation",
        body: "Other cost changes may affect the result. A lower reference rate alone does not fix the amount.",
      },
      {
        title: "Procedure",
        body: "Check Art. 270a CO for the request and conciliation procedure. Act promptly if the response is disputed.",
      },
    ],
    faqs: [
      {
        question: "Which rent should I use?",
        answer:
          "Start with the net rent and the basis in the latest binding adjustment or lease.",
      },
      {
        question: "May I simply pay less?",
        answer:
          "A request alone does not establish a new rent. Clarify the outcome before changing payments.",
      },
    ],
    related: [
      "wohnung-kuendigen",
      "nebenkostenabrechnung-pruefen",
      "einschreiben-online",
    ],
  },
  {
    slug: "brief-an-behoerde",
    category: "Authorities",
    metaTitle: "Write to a Swiss public authority",
    metaDescription:
      "Find the responsible office and reference number. Explain what you need, provide the relevant dates and list the documents enclosed.",
    h1: "Write a clear request to a Swiss authority",
    quickAnswer:
      "Address the right department, quote the file reference and put your request in the first paragraph. Follow the authority’s instructions about language, forms and evidence. Use the specified procedure if you are challenging a decision.",
    steps: [
      {
        title: "Identify the office",
        text: "Use the address and case number on the latest correspondence.",
      },
      {
        title: "State the request",
        text: "Say what you need the office to do and why. List relevant events in date order.",
      },
      {
        title: "Check the requirements",
        text: "Verify the filing channel, required documents and signature before sending.",
      },
    ],
    checklist: [
      "Responsible office and case reference",
      "Specific request and relevant dates",
      "List of enclosures",
      "Reply address and signature where required",
    ],
    notes: [
      {
        title: "Required forms",
        body: "Check whether a specific form or online portal is mandatory.",
      },
      {
        title: "Keeping a record",
        body: "Keep a copy of the request, enclosures and proof of submission.",
      },
    ],
    faqs: [
      {
        question: "What if I have no file number?",
        answer:
          "Use the subject and dates of earlier correspondence to help the office identify the matter.",
      },
      {
        question: "Can I appeal in a general letter?",
        answer:
          "Read the instructions on the decision before choosing a format. A general enquiry does not replace a required appeal.",
      },
    ],
    related: ["einsprache-erheben", "einschreiben-online", "brief-online-versenden"],
  },
];
