import { LetterJourney } from "./LetterJourney";

// The mailing is the moat: anyone can draft a letter; episto submits it to ePost,
// which prints and posts it, and Swiss Post delivers it. The home page shows
// that journey through the shared module so it never drifts from the other pages.
export function DispatchJourney() {
  return <LetterJourney />;
}
