// Subpath import: the package root also exports the zod schemas, which would
// follow this constant into every client bundle that shows the brand name.
import { BRAND_COLOR, BRAND_NAME } from "@episto/shared/brand";

export { BRAND_COLOR, BRAND_NAME };

/** Default site domain (used for metadata fallback). */
export const SITE_URL = "https://episto.ch";
