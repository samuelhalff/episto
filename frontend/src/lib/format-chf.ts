/**
 * Format an amount in cents as a CHF display string.
 * Used as a fallback when the backend display string is unavailable.
 * Dependency-free so marketing modules can use it without the query hooks.
 */
export function formatCentsAsCHF(cents: number): string {
  const whole = Math.floor(cents / 100);
  const frac = cents % 100;
  return `CHF ${whole}.${frac.toString().padStart(2, "0")}`;
}
