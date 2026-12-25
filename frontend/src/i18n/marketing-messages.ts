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
  "resumePrompt",
] as const;

export function pickMarketingMessages(
  messages: Record<string, unknown>,
): Record<string, unknown> {
  const picked: Record<string, unknown> = {};
  for (const namespace of MARKETING_CLIENT_NAMESPACES) {
    if (!(namespace in messages)) continue;
    const value = messages[namespace];
    // Only Header and the site menu need marketing translations in the browser.
    // Leave the homepage, specimen and footer copy in the server-rendered HTML.
    if (
      namespace === "marketing" &&
      value &&
      typeof value === "object" &&
      "nav" in value
    ) {
      picked.marketing = { nav: value.nav };
    } else {
      picked[namespace] = value;
    }
  }
  return picked;
}
