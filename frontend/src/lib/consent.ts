/**
 * Analytics is opt-in. Only an explicit grant permits loading Google Analytics.
 * Decisions persist in localStorage and are broadcast to the banner and loader.
 */

const ACK_KEY = "privacy_acknowledged";
const ANALYTICS_KEY = "analytics_consent";
const CONSENT_EVENT = "episto:consent-change";

export type AnalyticsConsent = "granted" | "denied" | null;

/** Whether the user has acted on the privacy notice (accepted or declined). */
export function isPrivacyAcknowledged(): boolean {
  if (typeof window === "undefined") return false;
  return localStorage.getItem(ACK_KEY) === "1";
}

export function acknowledgePrivacy(): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(ACK_KEY, "1");
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/** Current analytics consent: "granted", "denied", or null (undecided). */
export function getAnalyticsConsent(): AnalyticsConsent {
  if (typeof window === "undefined") return null;
  const value = localStorage.getItem(ANALYTICS_KEY);
  return value === "granted" || value === "denied" ? value : null;
}

export function setAnalyticsConsent(value: "granted" | "denied"): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(ANALYTICS_KEY, value);
  // Deciding on analytics also dismisses the privacy notice.
  localStorage.setItem(ACK_KEY, "1");
  window.dispatchEvent(new Event(CONSENT_EVENT));
}

/**
 * Analytics run by default and after « Akzeptieren »; only « Ablehnen »
 * (stored "denied") turns them off (Sam, 25.12.2026: "on ne charge plus rien
 * si Refuser, on prend les stats sinon"). Never true on the server.
 */
export function hasAnalyticsConsent(): boolean {
  if (typeof window === "undefined") return false;
  return getAnalyticsConsent() !== "denied";
}

/**
 * Subscribe to consent changes (same tab via a custom event, other tabs via
 * the storage event). Returns an unsubscribe function.
 */
export function subscribeConsent(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  window.addEventListener(CONSENT_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(CONSENT_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}
