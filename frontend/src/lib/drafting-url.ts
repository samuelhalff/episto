/**
 * The one place that builds the "write a letter" URL.
 *
 * Drafting templates carry their slug so the new draft starts seeded with the
 * topic (draft/new reads ?template=); service guides and every other page open
 * a blank draft, with registered delivery preselected on its dedicated guide.
 * The header, the mobile menu and the page CTAs all call this,
 * so a visitor reading a template guide gets the same seeded draft whichever
 * button they press. Paths are locale-less, for the i18n <Link>.
 */
import { isDraftTemplateSlug, isSelfSendSlug } from "./landing-routes";

export const NEW_DRAFT_PATH = "/draft/new";

export function getDraftingHref(templateSlug?: string | null): string {
  if (templateSlug === "einschreiben-online") return `${NEW_DRAFT_PATH}?delivery=registered`;
  // Self-send guides (residential lease) never seed the send flow.
  return templateSlug && isDraftTemplateSlug(templateSlug) && !isSelfSendSlug(templateSlug)
    ? `${NEW_DRAFT_PATH}?template=${encodeURIComponent(templateSlug)}`
    : NEW_DRAFT_PATH;
}

/**
 * Template slug of a locale-less pathname such as `/vorlagen/wohnung-kuendigen`
 * (what next-intl's usePathname returns), or null on any other page.
 */
export function getTemplateSlugFromPathname(
  pathname: string | null | undefined,
): string | null {
  const match = /^\/vorlagen\/([a-z0-9-]+)\/?$/.exec(pathname ?? "");
  return match?.[1] ?? null;
}

/** Drafting URL for the page at `pathname` (header and menu CTAs). */
export function getDraftingHrefForPathname(pathname: string | null | undefined): string {
  return getDraftingHref(getTemplateSlugFromPathname(pathname));
}
