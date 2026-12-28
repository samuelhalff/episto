// Purpose-limited first-party integration using the PostHog capture API.
// No SDK autocapture/replay; never forward caller-supplied event properties.
import { getAnalyticsConsent } from "./consent";
const legacyGranted = () => getAnalyticsConsent() === "granted";

const token = process.env.NEXT_PUBLIC_POSTHOG_KEY ?? "";
const host = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "";
export const POSTHOG_ENABLED = /^phc_[A-Za-z0-9_]+$/.test(token) && host === "https://eu.i.posthog.com";
const choiceKey = "posthog-consent-v1";
const sessionKey = "posthog-session-v1";
const idleMs = 30 * 60 * 1000;
const maxAgeMs = 365 * 24 * 60 * 60 * 1000;
const publicRoutes = new Set(["","help","imprint","pricing","privacy","signature-requirements","terms","vorlagen"]);
const publicCollections = ["vorlagen"];
const events = new Set(["draft_entry_started"]);
const allowedReferrers = new Set(["google.com", "google.ch", "google.fr", "bing.com", "duckduckgo.com", "chatgpt.com", "perplexity.ai", "claude.ai", "linkedin.com", "facebook.com", "instagram.com"]);
let lastPage = "";

export function publicPosthogPath(path: string): string | null {
  const match = path.match(/^\/(fr-CH|en-CH|de-CH|it-CH)(?:\/(.*?))?\/?$/);
  if (!match) return null;
  const locale = match[1];
  const rest = match[2] ?? "";
  const canonical = rest;
  if (publicRoutes.has(canonical)) return "/" + locale + (rest ? "/" + rest : "") + "/";
  for (const section of publicCollections) {
    if (canonical.startsWith(section + "/") && /^[a-z0-9/-]+$/i.test(canonical)) return "/" + locale + "/" + section + "/[page]/";
  }
  return null;
}

function savedChoice(): boolean | null {
  try {
    const raw = window.localStorage.getItem(choiceKey);
    if (!raw) return null;
    const value = JSON.parse(raw);
    if (typeof value.granted !== "boolean" || typeof value.at !== "number" || Date.now() - value.at >= maxAgeMs || value.at > Date.now()) return null;
    return value.granted;
  } catch { return null; }
}

export function posthogNeedsChoice(previouslyAccepted: boolean): boolean {
  return POSTHOG_ENABLED && previouslyAccepted && savedChoice() !== true;
}

export function setPosthogConsent(granted: boolean): void {
  if (!POSTHOG_ENABLED) return;
  try {
    if (!granted) {
      window.localStorage.removeItem(choiceKey);
      window.sessionStorage.removeItem(sessionKey);
      lastPage = "";
    } else {
      window.localStorage.setItem(choiceKey, JSON.stringify({ granted, at: Date.now() }));
    }
  } catch { /* fail closed */ }
}

function mayCapture(): boolean {
  if (!POSTHOG_ENABLED || typeof window === "undefined") return false;
  const { protocol, hostname } = window.location;
  return protocol === "https:" &&
    (hostname === "episto.ch" || hostname === "www.episto.ch") &&
    !navigator.webdriver &&
    !(navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl &&
    legacyGranted() && savedChoice() === true;
}

// UUIDv7: PostHog session identifiers encode their start time.
function newSessionId(now: number): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  for (let i = 5; i >= 0; i--) {
    bytes[i] = now % 256;
    now = Math.floor(now / 256);
  }
  bytes[6] = ((bytes[6] ?? 0) & 15) | 112;
  bytes[8] = ((bytes[8] ?? 0) & 63) | 128;
  const s = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
  return s.slice(0,8)+"-"+s.slice(8,12)+"-"+s.slice(12,16)+"-"+s.slice(16,20)+"-"+s.slice(20);
}

function sessionId(): string {
  const now = Date.now();
  const raw = window.sessionStorage.getItem(sessionKey);
  let id: string | undefined;
  if (raw) {
    const session = JSON.parse(raw);
    if (typeof session.id === "string" && /^[0-9a-f-]{36}$/.test(session.id) && typeof session.at === "number" && session.at <= now && now - session.at < idleMs) id = session.id;
  }
  id ??= newSessionId(now);
  window.sessionStorage.setItem(sessionKey, JSON.stringify({ id, at: now }));
  return id;
}

function publicReferrer(): string {
  try {
    const url = new URL(document.referrer);
    const domain = url.hostname.replace(/^www\./, "");
    return allowedReferrers.has(domain) ? "https://" + domain : "$direct";
  } catch { return "$direct"; }
}

function send(event: string, pathname: string): void {
  const session = sessionId();
  void fetch(host + "/capture/", {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=UTF-8" },
    credentials: "omit",
    referrerPolicy: "no-referrer",
    keepalive: true,
    body: JSON.stringify({
      api_key: token,
      event,
      properties: {
        distinct_id: session,
        $session_id: session,
        $process_person_profile: false,
        $geoip_disable: true,
        $current_url: window.location.origin + pathname,
        $pathname: pathname,
        $referrer: publicReferrer(),
        site_language: pathname.split("/")[1],
      },
    }),
  }).catch(() => {});
}

export function capturePosthogPageview(): void {
  try {
    const pathname = window.location.pathname;
    const safePath = publicPosthogPath(pathname);
    if (!safePath || !mayCapture()) {
      lastPage = "";
      if (savedChoice() !== true || !legacyGranted()) window.sessionStorage.removeItem(sessionKey);
      return;
    }
    if (lastPage === pathname) return;
    send("$pageview", safePath);
    lastPage = pathname;
  } catch { /* analytics must never interrupt the product */ }
}

export function capturePosthog(event: string): void {
  try {
    if (!events.has(event) || !mayCapture()) return;
    const safePath = publicPosthogPath(window.location.pathname);
    if (safePath) send(event, safePath);
  } catch { /* analytics must never interrupt the product */ }
}
