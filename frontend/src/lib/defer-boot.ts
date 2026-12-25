/**
 * Mobile LCP: on marketing pages, the framework's scripts (the async chunks in
 * <head>, the runtime and its low-priority preload) start right after the
 * first paint instead of competing with the CSS, fonts and hero image of the
 * first screen. Lighthouse (lantern) counts every request started before the
 * LCP in the LCP: the ~230 KB of React/Next JavaScript pushed it to 2.9-3.8 s.
 *
 * Same scripts, same attributes, still async: hydration only starts later.
 * Inline RSC data (`self.__next_f.push`) and other inline scripts stay where
 * they are; the `noModule` polyfill is left alone (modern browsers skip it).
 *
 * No capture or replay of clicks, submits or typing (owner rule, playbook
 * §12 item 10 bis): marketing pages have no form that submits, links are plain
 * `<a href>` and work before hydration, and client-only controls simply do
 * nothing until React has hydrated.
 *
 * This module is pure (no Node dependency). The HTTP response rewrite that
 * applies it is `defer-boot-node.ts`, installed by `instrumentation.ts`: pages
 * are rendered per request (CSP nonce), so a post-build rewrite of static HTML
 * would not cover them. Pattern ported from ark-fid.ch.
 */

/** id of the inline boot loader script. The HTML guard (ci/check-deferred-boot.mjs) looks for it. */
export const BOOT_LOADER_ID = "episto-boot";

/**
 * Inline loader, ES5, run once per page: `__epistoJs.push([src, id, integrity, crossOrigin])`.
 * Starts right after the first contentful paint (then two animation frames),
 * 3 s at the latest when the browser cannot report paints.
 */
export const BOOT_LOADER = `(function(w,d){var c=d.currentScript,n=c&&c.nonce,s=0,f=0,a=[];
function load(x){var e=d.createElement("script");e.src=x[0];if(x[1])e.id=x[1];if(x[2])e.integrity=x[2];if(x[3])e.crossOrigin=x[3];if(n)e.nonce=n;e.async=true;d.head.appendChild(e)}
w.__epistoJs={push:function(){for(var i=0;i<arguments.length;i++){if(f)load(arguments[i]);else a.push(arguments[i])}}};
function go(){if(f)return;f=1;for(var i=0;i<a.length;i++)load(a[i]);a=[]}
function une(){if(s)return;s=1;if(w.requestAnimationFrame)w.requestAnimationFrame(function(){w.requestAnimationFrame(go)});setTimeout(go,250)}
try{new PerformanceObserver(function(l){if(l.getEntries().some(function(e){return e.name==="first-contentful-paint"}))une()}).observe({type:"paint",buffered:true})}catch(e){}
setTimeout(une,3000)})(self,document)`;

const CHUNK_SRC_RE = /^\/_next\/static\/chunks\/[A-Za-z0-9_\-./%[\]~]+\.js$/;
const SAFE_VALUE_RE = /^[A-Za-z0-9+/=_\-.:]*$/;
const TAG_RE = /<script\b([^<>]*)><\/script>|<link\b([^<>]*?)\/?>/g;
const ATTR_RE = /\s+([A-Za-z][\w:-]*)(?:="([^"]*)")?/g;
const SCRIPT_ATTRS = new Set(["src", "async", "nonce", "id", "integrity", "crossorigin"]);
const LINK_ATTRS = new Set([
  "rel",
  "as",
  "fetchpriority",
  "nonce",
  "href",
  "integrity",
  "crossorigin",
]);
/** Beyond this, the end of a chunk is not a tag we target (tag split across two stream chunks). */
const MAX_HELD = 1024;

type Attrs = Map<string, string>;

function parseAttrs(raw: string, allowed: Set<string>): Attrs | null {
  const attrs: Attrs = new Map();
  let rest = raw;
  ATTR_RE.lastIndex = 0;
  let m: RegExpExecArray | null;
  while ((m = ATTR_RE.exec(raw))) {
    const name = (m[1] ?? "").toLowerCase();
    if (!allowed.has(name)) return null;
    const value = m[2] ?? "";
    if (name !== "src" && name !== "href" && !SAFE_VALUE_RE.test(value)) return null;
    attrs.set(name, value);
    rest = rest.replace(m[0], "");
  }
  return rest.trim() === "" ? attrs : null;
}

type Entry = [string, string, string, string];

/** A framework script to defer: async chunk under /_next/static/chunks (not the noModule polyfill). */
function scriptEntry(raw: string): { entry: Entry; nonce: string } | null {
  const attrs = parseAttrs(raw, SCRIPT_ATTRS);
  if (!attrs || !attrs.has("async")) return null;
  const src = attrs.get("src") ?? "";
  if (!CHUNK_SRC_RE.test(src)) return null;
  return {
    entry: [
      src,
      attrs.get("id") ?? "",
      attrs.get("integrity") ?? "",
      attrs.get("crossorigin") ?? "",
    ],
    nonce: attrs.get("nonce") ?? "",
  };
}

/** Low-priority preload of the runtime chunk: it would start the download before the first paint. */
function isScriptPreload(raw: string): boolean {
  const attrs = parseAttrs(raw, LINK_ATTRS);
  return Boolean(
    attrs &&
    attrs.get("rel") === "preload" &&
    attrs.get("as") === "script" &&
    CHUNK_SRC_RE.test(attrs.get("href") ?? ""),
  );
}

const jsonForScript = (value: unknown) => JSON.stringify(value).replace(/</g, "\\u003c");

/**
 * Streaming rewrite of a Next HTML document: `push` takes the chunks in order
 * and returns the text to send; `flush` returns what is left at the end. A tag
 * split across two chunks is held until the next one. Each group of removed
 * scripts is replaced, in place of the first, by one inline script with the
 * same nonce; the first group of the document carries the loader.
 */
export class NextScriptDeferrer {
  private held = "";
  private loaderSent = false;
  removed = 0;

  push(text: string): string {
    let input = this.held + text;
    this.held = "";
    // Hold an unclosed tag (`<scr`), or an opened script without its `</script>`.
    let cut = -1;
    const lt = input.lastIndexOf("<");
    if (lt >= 0 && input.indexOf(">", lt) < 0) cut = lt;
    const sc = input.lastIndexOf("<script");
    if (sc >= 0 && input.indexOf("</script>", sc) < 0)
      cut = cut < 0 ? sc : Math.min(cut, sc);
    if (cut >= 0 && input.length - cut <= MAX_HELD) {
      this.held = input.slice(cut);
      input = input.slice(0, cut);
    }
    return this.rewrite(input);
  }

  flush(): string {
    const rest = this.held;
    this.held = "";
    return this.rewrite(rest);
  }

  private rewrite(input: string): string {
    if (!input.includes("/_next/static/chunks/")) return input;
    const entries: Entry[] = [];
    let nonce = "";
    const MARK = "\u0000episto-defer\u0000";
    const out = input.replace(TAG_RE, (tag, scriptAttrs?: string, linkAttrs?: string) => {
      if (scriptAttrs !== undefined) {
        const found = scriptEntry(scriptAttrs);
        if (!found) return tag;
        if (entries.length && found.nonce !== nonce) return tag;
        nonce = found.nonce;
        entries.push(found.entry);
        return entries.length === 1 ? MARK : "";
      }
      return linkAttrs !== undefined && isScriptPreload(linkAttrs) ? "" : tag;
    });
    if (!entries.length) return out;
    this.removed += entries.length;
    const nonceAttr = nonce ? ` nonce="${nonce}"` : "";
    const call = `self.__epistoJs.push.apply(self.__epistoJs,${jsonForScript(entries)})`;
    const script = this.loaderSent
      ? `<script${nonceAttr}>${call}</script>`
      : `<script id="${BOOT_LOADER_ID}"${nonceAttr}>${BOOT_LOADER};${call}</script>`;
    this.loaderSent = true;
    return out.replace(MARK, () => script);
  }
}

/** Rewrite of a whole document (tests, documents already in memory). */
export function deferNextScripts(html: string): string {
  const d = new NextScriptDeferrer();
  return d.push(html) + d.flush();
}

const MARKETING_SECTIONS = new Set([
  "pricing",
  "help",
  "privacy",
  "terms",
  "imprint",
  "signature-requirements",
]);

/**
 * Marketing document paths whose framework scripts start after first paint:
 * `/<locale>`, `/<locale>/<section>`, `/<locale>/vorlagen[/<slug>]`. Application
 * routes (draft, review, checkout, resume, admin) keep Next's default loading.
 * Unknown slugs are 404 pages and are harmless either way.
 */
export function isMarketingDocumentPath(
  url: string,
  locales: readonly string[],
): boolean {
  const pathname = (url.split(/[?#]/, 1)[0] ?? "").replace(/\/+$/, "");
  const segments = pathname.split("/").filter(Boolean);
  const [locale, section, slug, ...rest] = segments;
  if (!locale || !locales.includes(locale) || rest.length > 0) return false;
  if (section === undefined) return true;
  if (section === "vorlagen") return true;
  return slug === undefined && MARKETING_SECTIONS.has(section);
}
