import { REGISTRY } from "./registry.ts";
import type { TemplateGuidanceEntry } from "./types.ts";

export type { TemplateGuidanceEntry } from "./types.ts";

/** Server-owned guidance for an authored locale and a validated template slug. */
export function getTemplateGuidance(
  locale: string | null | undefined,
  slug: string,
): TemplateGuidanceEntry | null {
  const language = (locale ?? "").slice(0, 2).toLowerCase();
  const table = REGISTRY[language];
  return table?.[slug] ?? null;
}
