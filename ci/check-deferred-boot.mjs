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
 * An application route (/de-CH/draft/new) must keep Next's default loading
 * (no boot loader): the deferral is scoped to marketing pages.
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

/** Problems of one served HTML document (exported for the unit test). */
export function inspectHtml(html) {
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
      if (!res.ok) throw new Error(`${src}: HTTP ${res.status}`);
      sizes.set(
        src,
        zlib.gzipSync(Buffer.from(await res.arrayBuffer()), { level: 9 }).length,
      );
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
    for (const problem of inspectHtml(page.text)) failures.push(`${path}: ${problem}`);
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
  } else if (
    app.text.includes(`id="${BOOT_LOADER_ID}"`) ||
    !/<script\b[^>]*\bsrc="\/_next\//.test(app.text)
  ) {
    failures.push(
      `${APP_PATH}: application routes must keep Next's default script loading`,
    );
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
