/**
 * Message namespaces sent to the browser on every page under [locale].
 *
 * Marketing pages render their copy on the server; only these namespaces are
 * read by client components there (header, menus, pricing calculator, resume
 * prompt, error boundary). The application layouts (draft, resume, admin)
 * provide the complete dictionary through ApplicationShell.
 * `marketing-bundle.test.ts` fails when a client module reachable from a
 * marketing route reads a namespace that is not listed here.
 */
export const MARKETING_CLIENT_NAMESPACES = [
  "common",
  "marketing",
  "pricing",
  "help",
  "resumePrompt",
  // Shared letter-journey copy (rendered by marketing client islands).
  "letterJourney",
] as const;

export function pickMarketingMessages(
  messages: Record<string, unknown>,
): Record<string, unknown> {
  const picked: Record<string, unknown> = {};
  for (const namespace of MARKETING_CLIENT_NAMESPACES) {
    if (namespace in messages) picked[namespace] = messages[namespace];
  }
  return picked;
}
