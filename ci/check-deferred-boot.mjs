#!/usr/bin/env node
/**
 * Post-build guard: on marketing pages, no framework JavaScript is requested
 * before the first paint.
 *
 * Usage: node ci/check-deferred-boot.mjs <origin> [--budget-kb N]
 *   origin: a running build of the frontend (standalone `node server.js`),
 *   e.g. http://127.0.0.1:3100. The pages render per request (CSP nonce), so
 *   the HTML is read from the server, not from files.
 *
 * For each marketing page the served HTML must
 *   - carry exactly one inline boot loader (<script id="episto-boot">,
 *     src/lib/defer-boot.ts), which starts the framework chunks after the
 *     first contentful paint;
 *   - contain no <script src> (other than the `noModule` polyfill, which
 *     modern browsers never fetch) and no script preload/modulepreload: any of
 *     them would start a download before the first paint and count in the
 *     mobile LCP (Lighthouse lantern).
 * and it must still hydrate: the loader defines and starts the queue, the
 * queue is not empty, every entry is a framework chunk served as JavaScript,
 * and the loader and queue scripts carry the response's CSP nonce.
 * An application route (/de-CH/draft/new) must keep Next's default loading
 * (no boot loader) with at least one executable chunk script (CSP nonce).
 * Real hydration in a browser is checked by ci/hydration-smoke.mjs.
 *
 * It also reports the first-load JavaScript of each page (the chunks the boot
 * loader starts, gzip level 9, fetched from the server), bundler-independent;
 * with --budget-kb it fails above that size. The chunk-level guard for
 * application code and the Turbopack budget is ci/check-marketing-bundle.mjs.
 */
import { Buffer } from "node:buffer";
import zlib from "node:zlib";

const { fetch } = globalThis;

const BOOT_LOADER_ID = "episto-boot";

export const MARKETING_PATHS = [
  "/de-CH",
  "/fr-CH",
  "/it-CH",
  "/en-CH",
  "/de-CH/pricing",
  "/de-CH/help",
  "/de-CH/privacy",
  "/de-CH/terms",
  "/de-CH/imprint",
  "/de-CH/signature-requirements",
  "/de-CH/vorlagen",
  "/de-CH/vorlagen/einschreiben-online",
  "/fr-CH/vorlagen/brief-online-versenden",
];

const APP_PATH = "/de-CH/draft/new";

const TAG_RE = /<(script|link)\b([^>]*)>/gi;
const ATTR_RE = /([A-Za-z][\w:-]*)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g;

function attributes(raw) {
  const attrs = new Map();
  for (const m of raw.matchAll(ATTR_RE)) {
    attrs.set(m[1].toLowerCase(), m[2] ?? m[3] ?? m[4] ?? "");
  }
  return attrs;
}

const CHUNK_RE = /^\/_next\/static\/chunks\/[A-Za-z0-9_\-./%[\]~]+\.js$/;
const PUSH_RE = /self\.__epistoJs\.push\.apply\(self\.__epistoJs,(\[.*?\]\])\)/;
const INLINE_SCRIPT_RE = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;

/** Nonce of `script-src` in a Content-Security-Policy header, or null. */
export function cspNonce(header) {
  return /script-src[^;]*'nonce-([^']+)'/.exec(header ?? "")?.[1] ?? null;
}

/**
 * Problems of one served marketing document (exported for the unit test).
 * `nonce` is the CSP nonce of the response: the loader and every script that
 * feeds it must carry it, or the browser refuses them and nothing hydrates.
 */
export function inspectHtml(html, nonce) {
  const problems = [];
  let loaders = 0;
  for (const m of html.matchAll(TAG_RE)) {
    const tag = m[1].toLowerCase();
    const attrs = attributes(m[2]);
    if (tag === "script") {
      if (attrs.get("id") === BOOT_LOADER_ID) loaders += 1;
      if (attrs.has("src") && !attrs.has("nomodule")) {
        problems.push(`script requested before first paint: ${attrs.get("src")}`);
      }
    } else {
      const rel = (attrs.get("rel") ?? "").toLowerCase().split(/\s+/);
      const as = (attrs.get("as") ?? "").toLowerCase();
      if (rel.includes("modulepreload") || (rel.includes("preload") && as === "script")) {
        problems.push(`script preloaded before first paint: ${attrs.get("href")}`);
      }
    }
  }
  if (loaders !== 1)
    problems.push(`expected one boot loader (#${BOOT_LOADER_ID}), found ${loaders}`);

  // The loader must define the queue and start it; each queue push must be
  // executable under the CSP (same nonce as the response header).
  let loaderOk = false;
  for (const m of html.matchAll(INLINE_SCRIPT_RE)) {
    const attrs = attributes(m[1]);
    const body = m[2];
    const isLoader = attrs.get("id") === BOOT_LOADER_ID;
    if (!isLoader && !PUSH_RE.test(body)) continue;
    if (isLoader) {
      loaderOk =
        body.includes("w.__epistoJs={push:") &&
        body.includes("first-contentful-paint") &&
        PUSH_RE.test(body);
    }
    if (!nonce) problems.push("response has no script-src nonce in its CSP header");
    else if (attrs.get("nonce") !== nonce)
      problems.push(
        `${isLoader ? "boot loader" : "boot queue script"} nonce does not match the CSP nonce`,
      );
  }
  if (loaders === 1 && !loaderOk)
    problems.push("boot loader is empty or does not queue the framework chunks");
  const chunks = bootChunks(html);
  if (chunks.length === 0) problems.push("boot queue is empty: nothing would hydrate");
  for (const src of chunks) {
    if (!CHUNK_RE.test(src))
      problems.push(`boot queue entry is not a framework chunk: ${src}`);
  }
  return [...new Set(problems)];
}

/** Problems of the application route: Next's own, executable script tags. */
export function inspectAppHtml(html, nonce) {
  const problems = [];
  if (html.includes(`id="${BOOT_LOADER_ID}"`))
    problems.push("application route must keep Next's default script loading");
  let executable = 0;
  for (const m of html.matchAll(TAG_RE)) {
    if (m[1].toLowerCase() !== "script") continue;
    const attrs = attributes(m[2]);
    const src = attrs.get("src") ?? "";
    if (!CHUNK_RE.test(src) || attrs.has("nomodule")) continue;
    if (nonce && attrs.get("nonce") !== nonce) {
      problems.push(`script nonce does not match the CSP nonce: ${src}`);
    } else {
      executable += 1;
    }
  }
  if (!nonce) problems.push("response has no script-src nonce in its CSP header");
  if (executable === 0)
    problems.push("no executable framework script (nothing would hydrate)");
  return problems;
}

/** Chunks handed to the boot loader, in order. */
export function bootChunks(html) {
  const chunks = [];
  for (const m of html.matchAll(
    /self\.__epistoJs\.push\.apply\(self\.__epistoJs,(\[.*?\]\])\)/g,
  )) {
    for (const entry of JSON.parse(m[1])) chunks.push(entry[0]);
  }
  return chunks;
}

async function fetchText(url) {
  const res = await fetch(url, { headers: { accept: "text/html" }, redirect: "manual" });
  return {
    status: res.status,
    type: res.headers.get("content-type") ?? "",
    nonce: cspNonce(res.headers.get("content-security-policy")),
    text: await res.text(),
  };
}

async function main() {
  const args = process.argv.slice(2);
  const origin = (args.find((arg) => !arg.startsWith("--")) ?? "").replace(/\/+$/, "");
  const budgetIndex = args.indexOf("--budget-kb");
  const budget = budgetIndex >= 0 ? Number(args[budgetIndex + 1]) : null;
  if (!origin) {
    console.error("usage: node ci/check-deferred-boot.mjs <origin> [--budget-kb N]");
    process.exit(2);
  }

  const failures = [];
  const sizes = new Map();
  const chunkSize = async (src) => {
    if (!sizes.has(src)) {
      const res = await fetch(origin + src);
      const type = res.headers.get("content-type") ?? "";
      const bytes = Buffer.from(await res.arrayBuffer());
      if (!res.ok || !/javascript/.test(type) || bytes.length === 0) {
        failures.push(`${src}: not loadable as JavaScript (HTTP ${res.status} ${type})`);
      }
      sizes.set(src, zlib.gzipSync(bytes, { level: 9 }).length);
    }
    return sizes.get(src);
  };

  console.log("Marketing pages (framework JS after first paint):");
  for (const path of MARKETING_PATHS) {
    const page = await fetchText(origin + path);
    if (page.status !== 200 || !page.type.startsWith("text/html")) {
      failures.push(`${path}: HTTP ${page.status} ${page.type}`);
      continue;
    }
    for (const problem of inspectHtml(page.text, page.nonce)) {
      failures.push(`${path}: ${problem}`);
    }
    const chunks = bootChunks(page.text);
    let gzip = 0;
    for (const src of chunks) gzip += await chunkSize(src);
    const kb = gzip / 1024;
    console.log(`  ${path}\t${chunks.length} chunks\t${kb.toFixed(1)} KB gzip`);
    if (budget !== null && kb > budget) {
      failures.push(
        `${path}: first-load JS ${kb.toFixed(1)} KB gzip exceeds ${budget} KB`,
      );
    }
  }

  const app = await fetchText(origin + APP_PATH);
  if (app.status !== 200) {
    failures.push(`${APP_PATH}: HTTP ${app.status}`);
  } else {
    for (const problem of inspectAppHtml(app.text, app.nonce)) {
      failures.push(`${APP_PATH}: ${problem}`);
    }
  }

  if (failures.length > 0) {
    console.error(`\n${failures.length} problem(s):`);
    for (const failure of failures) console.error(`  - ${failure}`);
    process.exit(1);
  }
  console.log(
    "OK: no framework script before first paint on marketing pages; app route unchanged.",
  );
}

if (import.meta.url === `file://${process.argv[1]}`) {
  await main();
}
