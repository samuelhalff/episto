/**
 * "Returning visitor" hint: set once this browser has held an episto session,
 * cleared when the API reports there is none. Marketing pages read it to decide
 * whether to load the resume-draft prompt (React Query, session and draft
 * hooks) at all; first-time visitors never download or call any of it.
 *
 * Storage holds no identifier, only "1". Best-effort: when storage is
 * unavailable the prompt simply does not appear on marketing pages.
 */
export const RETURNING_VISITOR_KEY = "episto.returning-visitor.v1";

export function markReturningVisitor(): void {
  try {
    window.localStorage.setItem(RETURNING_VISITOR_KEY, "1");
  } catch {
    // Best-effort hint only.
  }
}

export function clearReturningVisitor(): void {
  try {
    window.localStorage.removeItem(RETURNING_VISITOR_KEY);
  } catch {
    // Best-effort hint only.
  }
}

export function isReturningVisitor(): boolean {
  try {
    return window.localStorage.getItem(RETURNING_VISITOR_KEY) === "1";
  } catch {
    return false;
  }
}
