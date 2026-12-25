import { describe, expect, it } from "vitest";
import { deferNextScripts } from "../frontend/src/lib/defer-boot";
import {
  bootChunks,
  cspNonce,
  inspectAppHtml,
  inspectHtml,
} from "./check-deferred-boot.mjs";

const N = "n0nce";
const NEXT_HTML =
  `<!DOCTYPE html><html><head>` +
  `<link rel="stylesheet" href="/_next/static/chunks/a.css" nonce="${N}"/>` +
  `<link rel="preload" as="script" fetchPriority="low" nonce="${N}" href="/_next/static/chunks/webpack-1.js"/>` +
  `<script src="/_next/static/chunks/main-app-2.js" async="" nonce="${N}"></script>` +
  `<script src="/_next/static/chunks/polyfills-3.js" noModule="" nonce="${N}"></script>` +
  `</head><body><h1>Hallo</h1>` +
  `<script src="/_next/static/chunks/webpack-1.js" nonce="${N}" id="_R_" async=""></script>` +
  `<script nonce="${N}">self.__next_f.push([1,"x"])</script></body></html>`;

describe("check-deferred-boot (served HTML guard)", () => {
  it("reads the script-src nonce of the CSP header", () => {
    expect(
      cspNonce(
        `default-src 'self'; script-src 'self' 'nonce-${N}' https://js.stripe.com`,
      ),
    ).toBe(N);
    expect(cspNonce("default-src 'self'")).toBeNull();
  });

  it("fails on Next's default HTML: scripts and preload before first paint, no loader", () => {
    const problems = inspectHtml(NEXT_HTML, N) as string[];
    expect(problems).toContain(
      "script preloaded before first paint: /_next/static/chunks/webpack-1.js",
    );
    expect(problems).toContain(
      "script requested before first paint: /_next/static/chunks/main-app-2.js",
    );
    expect(problems.some((p) => p.startsWith("expected one boot loader"))).toBe(true);
    expect(problems.join("\n")).not.toContain("polyfills-3.js");
  });

  it("passes on the deferred HTML and lists the chunks the loader starts", () => {
    const deferred = deferNextScripts(NEXT_HTML);
    expect(inspectHtml(deferred, N)).toEqual([]);
    expect(bootChunks(deferred)).toEqual([
      "/_next/static/chunks/main-app-2.js",
      "/_next/static/chunks/webpack-1.js",
    ]);
  });

  it("fails on broken hydration: empty boot, empty loader, wrong nonce", () => {
    const deferred = deferNextScripts(NEXT_HTML);
    // Mutation from the review: an empty loader and nothing queued.
    const emptyBoot = NEXT_HTML.replace(/<link rel="preload"[^>]*>/, "")
      .replace(
        /<script src="\/_next\/static\/chunks\/(main-app|webpack)[^>]*><\/script>/g,
        "",
      )
      .replace("</head>", `<script id="episto-boot" nonce="${N}"></script></head>`);
    expect(inspectHtml(emptyBoot, N)).toEqual([
      "boot loader is empty or does not queue the framework chunks",
      "boot queue is empty: nothing would hydrate",
    ]);
    expect(inspectHtml(deferred, "other")).toContain(
      "boot loader nonce does not match the CSP nonce",
    );
    expect(inspectHtml(deferred, null)).toContain(
      "response has no script-src nonce in its CSP header",
    );
  });

  it("fails on any other early script, e.g. a third-party tag or a module preload", () => {
    const deferred = deferNextScripts(NEXT_HTML);
    const withTag = deferred.replace(
      "</head>",
      `<script async src="https://www.googletagmanager.com/gtag/js"></script><link rel="modulepreload" href="/x.js"></head>`,
    );
    expect(inspectHtml(withTag, N)).toEqual([
      "script requested before first paint: https://www.googletagmanager.com/gtag/js",
      "script preloaded before first paint: /x.js",
    ]);
  });

  it("application route: needs an executable chunk script with the CSP nonce", () => {
    expect(inspectAppHtml(NEXT_HTML, N)).toEqual([]);
    const onlyPolyfill = `<html><head><script src="/_next/static/chunks/polyfills-3.js" noModule="" nonce="${N}"></script></head></html>`;
    expect(inspectAppHtml(onlyPolyfill, N)).toEqual([
      "no executable framework script (nothing would hydrate)",
    ]);
    expect(inspectAppHtml(NEXT_HTML, "other")).toContain(
      "no executable framework script (nothing would hydrate)",
    );
    expect(inspectAppHtml(deferNextScripts(NEXT_HTML), N)).toContain(
      "application route must keep Next's default script loading",
    );
  });
});
