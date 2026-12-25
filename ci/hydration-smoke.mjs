#!/usr/bin/env node
/* global document, performance */
/**
 * Browser smoke of the deferred boot (src/lib/defer-boot.ts) on a running
 * build: node ci/hydration-smoke.mjs <origin>
 *
 *  - a marketing page requests no framework chunk before its first contentful
 *    paint, then hydrates: the native menu fallback gives way to the React
 *    menu button, which opens the menu dialog;
 *  - with the framework JavaScript blocked, the native menus work: the mobile
 *    menu and the language list open and their plain links navigate;
 *  - an application route (/de-CH/draft/new) hydrates.
 * Companion of ci/check-deferred-boot.mjs (static HTML checks).
 */
import { chromium } from "@playwright/test";

const origin = (process.argv[2] ?? "").replace(/\/+$/, "");
if (!origin) {
  console.error("usage: node ci/hydration-smoke.mjs <origin>");
  process.exit(2);
}

const CHUNK = /\/_next\/static\/chunks\/.*\.js(\?|$)/;
const results = [];
const check = (name, ok, detail = "") =>
  results.push(`${ok ? "PASS" : "FAIL"} ${name}${detail ? ` (${detail})` : ""}`);

/** React has attached to an element matched by `selector`. */
const hydrated = (page, selector) =>
  page
    .waitForFunction(
      (sel) =>
        [...document.querySelectorAll(sel)].some((el) =>
          Object.keys(el).some((key) => key.startsWith("__reactFiber")),
        ),
      selector,
      { timeout: 20000 },
    )
    .then(
      () => true,
      () => false,
    );

const phone = { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true };
const browser = await chromium.launch();
try {
  // 1. Marketing page: chunks after first paint, then React takes over the menu.
  {
    const context = await browser.newContext(phone);
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", (error) => errors.push(String(error)));
    await page.goto(`${origin}/de-CH`, { waitUntil: "load" });
    const ok = await hydrated(page, "header *");
    check("marketing page hydrates", ok);
    const timing = await page.evaluate((source) => {
      const pattern = new RegExp(source);
      const fcp =
        performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? -1;
      const starts = performance
        .getEntriesByType("resource")
        .filter((entry) => pattern.test(entry.name))
        .map((entry) => entry.startTime);
      return { fcp, first: starts.length ? Math.min(...starts) : -1 };
    }, CHUNK.source);
    check(
      "no framework chunk before first contentful paint",
      timing.fcp > 0 && timing.first >= timing.fcp,
      `FCP ${timing.fcp.toFixed(0)} ms, first chunk ${timing.first.toFixed(0)} ms`,
    );
    await page
      .locator('header details[data-native-menu="site"]')
      .waitFor({ state: "detached", timeout: 10000 })
      .then(
        () => check("native mobile menu replaced by the React button", true),
        () => check("native mobile menu replaced by the React button", false),
      );
    await page.locator("header button.menu-trigger-button").click();
    await page
      .getByRole("dialog")
      .waitFor({ state: "visible", timeout: 10000 })
      .then(
        () => check("React mobile menu opens after hydration", true),
        () => check("React mobile menu opens after hydration", false),
      );
    check("no page errors", errors.length === 0, errors.slice(0, 2).join(" | "));
    await context.close();
  }

  // 2. Framework JS blocked: the native menus work with plain links.
  {
    const context = await browser.newContext(phone);
    const page = await context.newPage();
    await page.route(CHUNK, (route) => route.abort());
    await page.goto(`${origin}/de-CH`, { waitUntil: "load" });
    await page.locator('header details[data-native-menu="site"] > summary').click();
    await page
      .locator('header details[data-native-menu="site"] a[href="/de-CH/pricing"]')
      .click();
    await page.waitForURL(/\/de-CH\/pricing$/, { timeout: 10000 }).then(
      () => check("without JS: mobile menu link navigates", true),
      () => check("without JS: mobile menu link navigates", false, page.url()),
    );
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.locator('header details[data-native-menu="language"] > summary').click();
    await page
      .locator('header details[data-native-menu="language"] a[href="/fr-CH/pricing"]')
      .click();
    await page.waitForURL(/\/fr-CH\/pricing$/, { timeout: 10000 }).then(
      () => check("without JS: language link navigates", true),
      () => check("without JS: language link navigates", false, page.url()),
    );
    await context.close();
  }

  // 3. Application route keeps hydrating.
  {
    const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
    const page = await context.newPage();
    await page.goto(`${origin}/de-CH/draft/new`, { waitUntil: "load" });
    check("application route hydrates", await hydrated(page, "body *"));
    await context.close();
  }
} catch (error) {
  check(
    "smoke ran",
    false,
    error instanceof Error ? error.message.split("\n")[0] : error,
  );
} finally {
  await browser.close();
}

console.log(results.join("\n"));
process.exit(results.some((line) => line.startsWith("FAIL")) ? 1 : 0);
