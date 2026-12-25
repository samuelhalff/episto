#!/usr/bin/env node
/**
 * Post-build guard for the JavaScript that marketing pages load first.
 *
 * Usage: node ci/check-marketing-bundle.mjs [frontend/.next]
 *
 * For each marketing route, the first-load set is the framework's root chunks
 * plus every entry chunk named in the route's client reference manifest (this
 * matches the <script src> tags of the served HTML, minus the nomodule
 * polyfill). The check fails when
 *   - application code reaches those chunks (React Query, toasts, animation
 *     library, zod, session/draft API calls, the resume prompt),
 *   - guide content reaches them (any guide title of any locale: guides are
 *     rendered on the server, the browser never needs the registry),
 *   - the compressed first-load size of a route exceeds the budget,
 *   - pricing is fetched in the browser: pages render the server-checked
 *     snapshot, so "/v1/pricing" must not appear in the first-load chunks nor
 *     in any chunk they can load after hydration.
 *
 * Chunks a route can load after hydration (dynamic import(), found by their
 * paths in the first-load chunks) are listed with their size. None of them
 * may load for a first-time visitor who does nothing: the static guard
 * (frontend/tests/marketing-bundle.test.ts, ON_DEMAND_IMPORTS) only admits
 * declared on-demand imports (returning visitors, clicks, 404, Sentry with a
 * DSN), so the budget below covers everything a first visit downloads.
 *
 * The static companion is frontend/tests/marketing-bundle.test.ts.
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";
import zlib from "node:zlib";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const nextDir = path.resolve(process.argv[2] ?? path.join(repoRoot, "frontend/.next"));

/** Marketing routes, by app-router page key. */
const MARKETING_PAGES = [
  "/[locale]/page",
  "/[locale]/pricing/page",
  "/[locale]/vorlagen/page",
  "/[locale]/vorlagen/[slug]/page",
  "/[locale]/help/page",
  "/[locale]/privacy/page",
  "/[locale]/terms/page",
  "/[locale]/imprint/page",
  "/[locale]/signature-requirements/page",
];

/**
 * Budget for the gzip-compressed first-load JavaScript of one marketing route
 * (the proxy serves brotli, which is smaller still). React DOM plus the Next
 * router alone are about 120 KB of it. Before the marketing/application split
 * the routes loaded 366-383 KB (Turbopack); after it 228.3-234.6 KB (Turbopack
 * production build after merging passe-1 a/b/c, 25.12.2026), and 228.3-233.3 KB
 * once pricing moved to the server (same day; the pricing page is the
 * largest). The language dropdown and the mobile menu dialog then moved out of
 * the first load (loaded on first use, about 27 KB of Turbopack chunks:
 * dropdown/popper 15.5 KB, dialog 11.3 KB); the webpack build of that change
 * served 191.0-196.6 KB (ci/check-deferred-boot.mjs). The Turbopack build
 * measured 203.1-208.7 KB gzip (25.12.2026, pricing is the maximum). Budget =
 * measured maximum + about 5 KB; never raise it to let a regression through.
 *
 * Since the same change, this JavaScript starts only after the first paint
 * (src/lib/defer-boot.ts, guarded by ci/check-deferred-boot.mjs), so it no
 * longer delays the LCP; the budget still bounds main-thread work and data.
 */
export const FIRST_LOAD_GZIP_BUDGET_KB = 214;

/** Present in any chunk that fetches pricing in the browser. */
const CLIENT_PRICING_MARKER = "/v1/pricing";

/** Strings that only exist in application modules (minification keeps them). */
const FORBIDDEN_MARKERS = [
  ["No QueryClient set", "@tanstack/react-query"],
  ["data-sonner-toaster", "sonner (toasts)"],
  ["framerAppearId", "framer-motion"],
  ["$ZodError", "zod"],
  ["/v1/sessions/current", "session hooks"],
  ["/v1/drafts", "draft hooks"],
  ["/v1/feedback", "feedback dialog (load on demand)"],
  ["episto.resume-draft-prompt-seen", "resume prompt (returning visitors only)"],
];

function guideTitles() {
  const titles = [];
  for (const locale of ["de", "fr", "it", "en", "en-requests", "en-postal"]) {
    const source = readFileSync(
      path.join(repoRoot, `frontend/src/lib/landing/${locale}.ts`),
      "utf8",
    );
    for (const match of source.matchAll(/\bh1:\s*"([^"\\]{12,})"/g)) {
      titles.push([match[1], `guide content (${locale})`]);
    }
  }
  if (titles.length < 4 * 10) {
    throw new Error(`Expected guide titles in lib/landing/*.ts, found ${titles.length}`);
  }
  return titles;
}

function loadManifest(pageKey) {
  const file = path.join(
    nextDir,
    "server/app",
    `${pageKey}_client-reference-manifest.js`,
  );
  if (!existsSync(file)) throw new Error(`Missing client reference manifest: ${file}`);
  const sandbox = { globalThis: {} };
  sandbox.self = sandbox.globalThis;
  vm.runInNewContext(readFileSync(file, "utf8"), sandbox);
  const manifest = sandbox.globalThis.__RSC_MANIFEST?.[pageKey];
  if (!manifest) throw new Error(`No manifest entry for ${pageKey} in ${file}`);
  // Turbopack (the CI and production bundler) lists every entry chunk here.
  // Without it the first-load set cannot be derived: fail rather than pass.
  if (!manifest.entryJSFiles || Object.keys(manifest.entryJSFiles).length === 0) {
    throw new Error(
      `${pageKey}: client reference manifest has no entryJSFiles (webpack build?). ` +
        "Run this guard on a Turbopack build (next build).",
    );
  }
  return manifest;
}

function main() {
  const buildManifest = JSON.parse(
    readFileSync(path.join(nextDir, "build-manifest.json"), "utf8"),
  );
  const markers = [...FORBIDDEN_MARKERS, ...guideTitles()];
  const chunkCache = new Map();
  const readChunk = (file) => {
    if (!chunkCache.has(file)) {
      const bytes = readFileSync(path.join(nextDir, file));
      chunkCache.set(file, {
        text: bytes.toString("utf8"),
        gzip: zlib.gzipSync(bytes, { level: 9 }).length,
        raw: bytes.length,
      });
    }
    return chunkCache.get(file);
  };

  const failures = [];
  const rows = [];
  for (const pageKey of MARKETING_PAGES) {
    const manifest = loadManifest(pageKey);
    const files = new Set(buildManifest.rootMainFiles);
    for (const list of Object.values(manifest.entryJSFiles ?? {})) {
      for (const file of list) files.add(file);
    }
    let raw = 0;
    let gzip = 0;
    for (const file of files) {
      const chunk = readChunk(file);
      raw += chunk.raw;
      gzip += chunk.gzip;
      for (const [marker, what] of markers) {
        if (!chunk.text.includes(marker)) continue;
        const key = `${pageKey}: ${what} found in ${file}`;
        if (!failures.some((failure) => failure.startsWith(key))) {
          failures.push(`${key} (e.g. "${marker.slice(0, 40)}")`);
        }
      }
    }
    // Chunks the route can load after hydration, referenced by path from its
    // own entry chunks (the framework's root chunks are shared by every page).
    const lazy = new Set();
    const queue = [...files].filter((file) => !buildManifest.rootMainFiles.includes(file));
    while (queue.length > 0) {
      const file = queue.pop();
      for (const match of readChunk(file).text.matchAll(/static\/chunks\/[A-Za-z0-9_.~-]+\.js/g)) {
        const ref = match[0];
        if (files.has(ref) || lazy.has(ref) || !existsSync(path.join(nextDir, ref))) continue;
        lazy.add(ref);
        queue.push(ref);
      }
    }
    let lazyGzip = 0;
    for (const file of [...files, ...lazy]) {
      const chunk = readChunk(file);
      if (lazy.has(file)) lazyGzip += chunk.gzip;
      if (chunk.text.includes(CLIENT_PRICING_MARKER)) {
        failures.push(
          `${pageKey}: browser-side pricing fetch ("${CLIENT_PRICING_MARKER}") in ${file}${lazy.has(file) ? " (loaded after hydration)" : ""}`,
        );
      }
    }
    const gzipKb = gzip / 1024;
    rows.push(
      `${pageKey}\t${files.size} chunks\t${(raw / 1024).toFixed(1)} KB raw\t${gzipKb.toFixed(1)} KB gzip\t(+${lazy.size} on-demand chunks, ${(lazyGzip / 1024).toFixed(1)} KB gzip)`,
    );
    if (gzipKb > FIRST_LOAD_GZIP_BUDGET_KB) {
      failures.push(
        `${pageKey}: first-load JS ${gzipKb.toFixed(1)} KB gzip exceeds the ${FIRST_LOAD_GZIP_BUDGET_KB} KB budget`,
      );
    }
  }

  console.log("Marketing first-load JavaScript:");
  for (const row of rows) console.log(`  ${row}`);
  if (failures.length > 0) {
    console.error(`\n${failures.length} problem(s):`);
    for (const failure of [...new Set(failures)]) console.error(`  - ${failure}`);
    process.exit(1);
  }
  console.log(
    "OK: no application code, guide content or browser pricing fetch; first load within budget.",
  );
}

main();
