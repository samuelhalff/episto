import type { LandingPage } from "./types";
import { MORE_GUIDES } from "./en-postal";
import { REQUEST_GUIDES } from "./en-requests";

export const EN_LANDING_PAGES: LandingPage[] = [
  {
    slug: "wohnung-kuendigen",
    category: "Renting",
    metaTitle: "End a residential lease in Switzerland",
    metaDescription:
      "Check the notice period and delivery date. A printed signature is not sufficient to terminate a residential lease. Sign and send the notice yourself.",
    h1: "How to give notice on a Swiss residential lease",
    quickAnswer:
      "Residential lease termination must be in writing (Art. 266l CO). A printed signature is not sufficient. Sign by hand on paper or use a qualified electronic signature with a qualified timestamp. Send the notice yourself and keep evidence of receipt.",
    steps: [
      {
        title: "Find the termination date",
        text: "Read the lease for notice periods and permitted dates. Work back from the date when notice must reach the landlord.",
      },
      {
        title: "Identify everyone on the lease",
        text: "Name the property and all tenants. Check who must sign and whether separate consent is needed for a family home.",
      },
      {
        title: "Sign and send it yourself",
        text: "On paper, sign by hand. The electronic alternative is a qualified electronic signature with a qualified timestamp (Art. 14 para. 2bis CO). Failure to comply with the form requirement makes the notice void (Art. 266o CO).",
      },
    ],
    checklist: [
      "Names of the tenants and landlord",
      "Address of the rented property",
      "Intended termination date",
      "Required signatures and request for confirmation",
    ],
    notes: [
      {
        title: "Printed signatures",
        body: "A signature printed by episto does not meet the written form requirement for this notice. Sign and send it yourself.",
      },
      {
        title: "Family home",
        body: "Check the consent requirements in Art. 266m CO before sending notice.",
      },
    ],
    faqs: [
      {
        question: "Can episto send the termination for me?",
        answer:
          "No. An episto letter carries a printed signature. For a residential lease that would make the notice void.",
      },
      {
        question: "What if I want to leave early?",
        answer:
          "Check the conditions for proposing a replacement tenant under Art. 264 CO before relying on an early release.",
      },
    ],
    related: ["abo-kuendigen", "mietmangel-melden", "mietzins-senken"],
  },
  {
    slug: "einschreiben-online",
    category: "Delivery",
    metaTitle: "Send registered mail online in Switzerland",
    metaDescription:
      "Prepare a registered letter online in minutes. Allow at least one day for printing and posting. Swiss Post provides proof of delivery.",
    h1: "Send a registered letter without visiting a post office",
    quickAnswer:
      "ePost prints your letter and hands it to Swiss Post. For registered mail, Swiss Post records provide proof of posting and delivery. You get a tracking link if ePost supplies a tracking number on acceptance.",
    steps: [
      {
        title: "Prepare the letter",
        text: "Describe your request, then check the draft, address and signature requirements.",
      },
      {
        title: "Confirm registered delivery",
        text: "Check the delivery option and total before paying. Allow at least one day for printing and posting, plus delivery time.",
      },
      {
        title: "Keep the records",
        text: "For registered mail, Swiss Post records provide proof of posting and delivery. Keep your dispatch confirmation and check the status with Swiss Post.",
      },
    ],
    checklist: [
      "Full Swiss recipient address",
      "Subject and request",
      "Date and signature",
      "Registered delivery selected",
    ],
    notes: [
      {
        title: "When to use registered mail",
        body: "Choose it when you need evidence that a letter was posted and delivered.",
      },
      {
        title: "Timing",
        body: "The payment date and the date Swiss Post receives the letter can differ.",
      },
    ],
    faqs: [
      {
        question: "What does registered mail cost?",
        answer:
          "The total includes registered postage and the service fee. You see the exact total before paying.",
        priceFacts: ["registered"],
      },
      {
        question: "How do I check delivery?",
        answer:
          "For registered mail, Swiss Post records provide proof of posting and delivery. Use the link in your confirmation if ePost supplied a tracking number. episto does not confirm delivery.",
      },
    ],
    related: ["wohnung-kuendigen", "brief-online-versenden", "beschwerde-schreiben"],
  },
  {
    slug: "krankenkasse-kuendigen",
    category: "Cancellations",
    metaTitle: "Switch basic health insurers in Switzerland",
    metaDescription:
      "After notice of the new January premium, your current basic health insurer must receive your cancellation by 30 November for a year-end switch.",
    h1: "Cancel Swiss basic health insurance at year end",
    quickAnswer:
      "The insurer must notify you of the new premium at least two months before it takes effect. After notice of the January premium, your cancellation must reach your current basic insurer by 30 November for a 31 December end date. Apply to the new insurer at the same time.",
    steps: [
      {
        title: "Check the premium notice",
        text: "Identify the basic policy and the date the new premium takes effect. Supplementary policies have separate terms.",
      },
      {
        title: "Apply and cancel in parallel",
        text: "Apply to the new basic insurer and send the cancellation to the current one without waiting for a reply.",
      },
      {
        title: "Keep the confirmations",
        text: "Send early enough for receipt and keep evidence. Check that the new insurer has confirmed uninterrupted cover to the old one.",
      },
    ],
    checklist: [
      "Full name, address and date of birth",
      "Insurance number and basic policy",
      "Requested end date",
      "Date and signature",
    ],
    notes: [
      {
        title: "When the letter must arrive",
        body: "What matters is receipt, not the postmark. After notice of the January premium, allow time for delivery by 30 November (Art. 7 para. 2 HIA).",
      },
      {
        title: "Mid-year changes",
        body: "The ordinary June option is for standard insurance with the ordinary deductible. It excludes optional deductibles, bonus insurance and restricted provider choice (Art. 94 para. 2 HIO, Art. 97 para. 2 HIO and Art. 100 para. 3 HIO).",
      },
    ],
    faqs: [
      {
        question: "Does posting on 30 November suffice?",
        answer:
          "No. For a year-end switch following the new January premium notice, the insurer needs the letter by 30 November. What matters is receipt, not the postmark.",
      },
      {
        question: "Can I switch mid-year?",
        answer:
          "With standard cover and the ordinary deductible, notice received by 31 March allows a switch at the end of June. With an optional deductible, bonus insurance or restricted provider choice, changes normally take effect at year end. The 30 November receipt deadline following notice of the January premium still applies. A mid-year premium change and other cases under Art. 7 HIA remain reserved (Art. 94 para. 3 HIO, Art. 97 para. 3 HIO and Art. 100 para. 4 HIO).",
      },
    ],
    related: ["versicherung-kuendigen", "abo-kuendigen", "einschreiben-online"],
  },
  {
    slug: "abo-kuendigen",
    category: "Cancellations",
    metaTitle: "Cancel a subscription in Switzerland",
    metaDescription:
      "Find the renewal date, check how to give notice and ask for written confirmation. Prepare a cancellation for a membership, magazine or online service.",
    h1: "Cancel a subscription and confirm the end date",
    quickAnswer:
      "Check the minimum term, renewal clause and required cancellation method first. Identify the subscription, specify the end date and request written confirmation. If the contract allows notice by post, leave time for delivery.",
    steps: [
      {
        title: "Check the renewal clause",
        text: "Find the minimum term and count back from the next renewal date.",
      },
      {
        title: "Name the subscription",
        text: "Use the exact plan and customer number from the invoice. Say whether you want the earliest possible end date.",
      },
      {
        title: "Verify the outcome",
        text: "Keep the notice and compare the confirmed end date with your next invoice.",
      },
    ],
    checklist: [
      "Provider and customer number",
      "Service or membership to cancel",
      "Requested end date",
      "Request for written confirmation",
    ],
    notes: [
      {
        title: "Automatic renewal",
        body: "Check which date the provider must receive notice by and which channel the terms require.",
      },
      {
        title: "Withdrawal and cancellation",
        body: "There is no general right to withdraw from Swiss online purchases. Check the provider’s terms. Art. 40a–40c CO covers certain cases such as unsolicited doorstep or telephone offers over 100 francs. Check the exclusions before relying on it.",
      },
    ],
    faqs: [
      {
        question: "Can I cancel immediately?",
        answer:
          "That depends on the terms and the reason. Check for a minimum term and any special cancellation clause.",
      },
      {
        question: "What if the end date is unclear?",
        answer:
          "Ask to cancel at the earliest permitted date and request written confirmation of that date.",
      },
    ],
    related: ["handyabo-kuendigen", "fitnessabo-kuendigen", "einschreiben-online"],
  },
  {
    slug: "arbeitsvertrag-kuendigen",
    category: "Employment",
    metaTitle: "Resign from a job in Switzerland",
    metaDescription:
      "Check your employment contract, notice period and signature requirements. Give a clear end date and ask your employer to confirm receipt.",
    h1: "Write a resignation letter for a Swiss employer",
    quickAnswer:
      "Read the employment contract and any applicable collective agreement. Identify when notice must arrive and whether a signed original is required. State clearly that you are resigning and distinguish the employment end date from your last working day.",
    steps: [
      {
        title: "Find the applicable terms",
        text: "Check whether you are on probation or have a fixed-term contract before calculating notice.",
      },
      {
        title: "Write to the employer",
        text: "Identify the employment relationship and state the requested termination date.",
      },
      {
        title: "Keep evidence",
        text: "Use the required form and request confirmation of receipt and of the end date.",
      },
    ],
    checklist: [
      "Employee and employer details",
      "Role and employment start date",
      "Clear resignation and end date",
      "Date and signature if required",
    ],
    notes: [
      {
        title: "Notice periods",
        body: "Check the rules applicable to your contract before using the periods in Art. 335c CO.",
      },
      {
        title: "Written form",
        body: "If an original handwritten signature is required, sign on paper and send it yourself.",
      },
    ],
    faqs: [
      {
        question: "Do I need to give a reason in the letter?",
        answer:
          "Keep the resignation itself clear. Check whether reasons have been requested or your agreement sets other requirements.",
      },
      {
        question: "Should I mention unused leave?",
        answer:
          "You can ask the employer to confirm the leave balance and last working day separately.",
      },
    ],
    related: ["abo-kuendigen", "einschreiben-online", "brief-an-behoerde"],
  },
  {
    slug: "versicherung-kuendigen",
    category: "Cancellations",
    metaTitle: "Cancel an insurance policy in Switzerland",
    metaDescription:
      "Identify the policy and renewal date, check the permitted form of notice and request confirmation of the end of cover.",
    h1: "Give notice on an insurance policy",
    quickAnswer:
      "Check the policy term, renewal conditions and notice period. Identify the exact cover to end and the date you want it to stop. Use the separate basic health insurance guide for compulsory health cover.",
    steps: [
      {
        title: "Identify the policy",
        text: "Copy the policy number and insured risk from the schedule.",
      },
      {
        title: "Check the reason for cancellation",
        text: "Distinguish normal renewal from a change in premium or a claim. Read the relevant clause.",
      },
      {
        title: "Coordinate replacement cover",
        text: "Ask for the exact end date before relying on a switch.",
      },
    ],
    checklist: [
      "Insurer and policyholder",
      "Policy number and cover concerned",
      "Requested end date and grounds if relevant",
      "Written confirmation requested",
    ],
    notes: [
      {
        title: "Scope",
        body: "Check whether Art. 35a ICA applies to your policy. Special rules and exclusions may apply.",
      },
      {
        title: "Multiple policies",
        body: "Specify which policies to cancel and which to leave unchanged.",
      },
    ],
    faqs: [
      {
        question: "Can I cancel when my premium changes?",
        answer:
          "Check the change notice and policy conditions for the available options and dates.",
      },
      {
        question: "Does this cover basic health insurance?",
        answer:
          "Use the basic health insurance guide for that switch. A supplementary policy has its own terms.",
      },
    ],
    related: ["krankenkasse-kuendigen", "abo-kuendigen", "einschreiben-online"],
  },
  {
    slug: "handyabo-kuendigen",
    category: "Cancellations",
    metaTitle: "Cancel a mobile phone plan in Switzerland",
    metaDescription:
      "Check the minimum term and any remaining device payments. Coordinate number transfer with the new provider before ending your mobile plan.",
    h1: "Cancel a mobile plan and keep control of your number",
    quickAnswer:
      "If you want to keep your number, coordinate the transfer before cancelling. Ask the new provider who will give notice. Check the minimum term, any device instalments and the cancellation channel in your contract.",
    steps: [
      {
        title: "Check your account",
        text: "List the line, customer number and any linked equipment.",
      },
      {
        title: "Plan the transfer",
        text: "Confirm whether the new operator handles cancellation as part of the transfer.",
      },
      {
        title: "Request confirmation",
        text: "Ask for the end date and a breakdown of any final charges.",
      },
    ],
    checklist: [
      "Customer number and mobile number",
      "Plan to cancel",
      "Requested end date",
      "Instructions about the number transfer",
    ],
    notes: [
      {
        title: "Bundles",
        body: "Specify whether other lines and broadband services should continue.",
      },
      {
        title: "Device payments",
        body: "Check the device agreement separately from the subscription.",
      },
    ],
    faqs: [
      {
        question: "Do I send my own notice when switching?",
        answer:
          "Ask the new operator before sending a separate cancellation. Two instructions can conflict.",
      },
      {
        question: "What if I am still in the minimum term?",
        answer:
          "Ask for the earliest end date and the cost of leaving earlier before instructing the provider.",
      },
    ],
    related: ["abo-kuendigen", "beschwerde-schreiben", "einschreiben-online"],
  },
  {
    slug: "fitnessabo-kuendigen",
    category: "Cancellations",
    metaTitle: "Cancel a gym membership in Switzerland",
    metaDescription:
      "Check the renewal clause, notice period and required address. Prepare a letter identifying the membership and requesting a confirmed end date.",
    h1: "End a gym membership before it renews",
    quickAnswer:
      "Read the renewal and cancellation clauses before the next billing period. Name your gym, membership number and desired end date. If you are moving or cannot train, check the special terms and what evidence the gym needs.",
    steps: [
      {
        title: "Read the membership terms",
        text: "Check who operates the gym and where notice must be sent.",
      },
      {
        title: "Choose the request",
        text: "Distinguish cancellation from a temporary freeze.",
      },
      {
        title: "Keep a record",
        text: "Ask for the final billing date and confirmation of any access card return.",
      },
    ],
    checklist: [
      "Club and member details",
      "Membership number",
      "End date or request for the earliest possible date",
      "Supporting evidence if needed",
    ],
    notes: [
      {
        title: "Early termination",
        body: "Check the specific clause before relying on relocation or illness.",
      },
      {
        title: "Renewal",
        body: "The billing interval and the contractual renewal date can differ.",
      },
    ],
    faqs: [
      {
        question: "Can I cancel because I moved?",
        answer:
          "Check whether the membership terms allow this and what proof they require.",
      },
      {
        question: "Is freezing the membership the same as cancelling?",
        answer:
          "A freeze may pause payments or extend the term. Ask for the terms in writing before choosing.",
      },
    ],
    related: ["abo-kuendigen", "einschreiben-online", "beschwerde-schreiben"],
  },
  ...REQUEST_GUIDES,
  ...MORE_GUIDES,
];
