import type { Locale } from "../i18n/routing";
import type { LANDING_SLUGS } from "./landing-routes";

// Last substantive copy edit, independent of deployment or tariff refreshes.
// The original guide dates come from the localized content history. Update
// only affected entries when editing guides.
const guideRevisions = {
  "wohnung-kuendigen": "2026-12-25",
  "einschreiben-online": "2026-12-25",
  "krankenkasse-kuendigen": "2026-12-25",
  "abo-kuendigen": "2026-12-25",
  "arbeitsvertrag-kuendigen": "2026-12-25",
  "versicherung-kuendigen": "2026-12-25",
  "handyabo-kuendigen": {
    "en-CH": "2026-12-25",
    "de-CH": "2026-07-25",
    "fr-CH": "2026-07-27",
    "it-CH": "2026-07-27",
  },
  "fitnessabo-kuendigen": "2026-12-25",
  "beschwerde-schreiben": "2026-12-25",
  "mahnung-schreiben": "2026-12-25",
  "einsprache-erheben": "2026-12-25",
  "mietzins-senken": "2026-12-25",
  "brief-an-behoerde": {
    "en-CH": "2026-12-25",
    "de-CH": "2026-07-25",
    "fr-CH": "2026-07-27",
    "it-CH": "2026-07-27",
  },
  "brief-online-versenden": "2026-12-25",
  "nebenkostenabrechnung-pruefen": "2026-12-25",
  "rechtsvorschlag-erheben": "2026-12-25",
  "mietmangel-melden": {
    "en-CH": "2026-12-25",
    "de-CH": "2026-07-27",
    "fr-CH": "2026-07-27",
    "it-CH": "2026-07-27",
  },
  "arbeitszeugnis-korrigieren": "2026-12-25",
} satisfies Record<
  (typeof LANDING_SLUGS)[number],
  string | Partial<Record<Locale, string>>
>;

const revisions: Partial<Record<string, string | Partial<Record<Locale, string>>>> = {
  "": "2026-12-25", // both delivery prices and dispatch summary
  "/pricing": "2026-12-25", // tariff date and payment sequence
  // Publication of the localized page copy (42d3949, aa2977d), independent
  // of the effective dates of the underlying legal documents.
  "/privacy": "2026-07-23",
  "/terms": "2026-07-23",
  "/imprint": "2026-07-23",
  "/help": "2026-12-25", // file limits, recovery and retention
  "/signature-requirements": "2026-12-25", // printed signatures and lease termination
  "/vorlagen": "2026-12-25", // prices and timing at first action
  ...Object.fromEntries(
    Object.entries(guideRevisions).map(([slug, date]) => [`/vorlagen/${slug}`, date]),
  ),
};

export function contentRevision(locale: Locale, pathname: string) {
  const entry = revisions[pathname];
  return typeof entry === "string" ? entry : entry?.[locale];
}
