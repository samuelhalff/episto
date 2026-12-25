import http from "node:http";
import { createRequire } from "node:module";
import vm from "node:vm";
import zlib from "node:zlib";
import { describe, expect, it } from "vitest";
import {
  BOOT_LOADER,
  BOOT_LOADER_ID,
  deferNextScripts,
  isMarketingDocumentPath,
  NextScriptDeferrer,
} from "../src/lib/defer-boot";
import { installDeferNextScripts } from "../src/lib/defer-boot-node";
import { routing } from "../src/i18n/routing";

/**
 * Marketing pages start the framework JS after first paint (src/lib/defer-boot.ts).
 * The post-build companion is ci/check-deferred-boot.mjs (served HTML of the
 * built server).
 */

const N = "abc123+/=";
const chunk = (name: string, extra = "") =>
  `<script src="/_next/static/chunks/${name}.js" async="" nonce="${N}"${extra}></script>`;
const DOC =
  `<!DOCTYPE html><html lang="de-CH"><head><meta charSet="utf-8"/>` +
  `<link rel="preload" href="/_next/static/media/a-s.p.woff2" as="font" crossorigin="" type="font/woff2"/>` +
  `<link rel="stylesheet" href="/_next/static/chunks/a.css" nonce="${N}" data-precedence="next"/>` +
  `<link rel="preload" as="script" fetchPriority="low" nonce="${N}" href="/_next/static/chunks/webpack-1.js"/>` +
  chunk("4bd1b696-1") +
  chunk("main-app-2") +
  chunk("app/%5Blocale%5D/page-3") +
  chunk("app/[locale]/layout-4") +
  `<script nonce="${N}">document.documentElement.dataset.themeReady="true"</script>` +
  `<script src="/_next/static/chunks/polyfills-4.js" noModule="" nonce="${N}"></script>` +
  `</head><body><main><h1>Kündigung per Einschreiben — Zürich</h1></main>` +
  `<script src="/_next/static/chunks/webpack-1.js" nonce="${N}" id="_R_" async=""></script>` +
  `<script nonce="${N}">self.__next_f.push([1,"0:\\u003cdiv\\u003e"])</script></body></html>`;

const EXPECTED = [
  ["/_next/static/chunks/4bd1b696-1.js", "", "", ""],
  ["/_next/static/chunks/main-app-2.js", "", "", ""],
  ["/_next/static/chunks/app/%5Blocale%5D/page-3.js", "", "", ""],
  ["/_next/static/chunks/app/[locale]/layout-4.js", "", "", ""],
  ["/_next/static/chunks/webpack-1.js", "_R_", "", ""],
];

/** Lists passed to __epistoJs.push, in document order. */
function pushed(html: string): string[][] {
  const lists = [
    ...html.matchAll(/self\.__epistoJs\.push\.apply\(self\.__epistoJs,(\[.*?\]\])\)/g),
  ];
  return lists.flatMap((m) => JSON.parse(m[1] ?? "[]") as string[][]);
}

describe("deferNextScripts", () => {
  it("removes Next's scripts and the runtime preload, keeps everything else", () => {
    const out = deferNextScripts(DOC);
    expect(out).not.toMatch(
      /<script src="\/_next\/static\/chunks\/(4bd1b696|main-app|app\/|webpack)/,
    );
    expect(out).not.toMatch(/rel="preload" as="script"/);
    expect(out).toContain("a-s.p.woff2");
    expect(out).toContain("a.css");
    expect(out).toMatch(/polyfills-4\.js" noModule=""/);
    expect(out).toContain("self.__next_f.push");
    expect(out).toContain("Kündigung per Einschreiben — Zürich");
    expect(out).not.toContain("\u0000");
    expect(out.split(`id="${BOOT_LOADER_ID}"`)).toHaveLength(2);
    expect(out.indexOf(BOOT_LOADER_ID)).toBeLessThan(out.indexOf("</head>"));
    expect(out).toContain(`<script id="${BOOT_LOADER_ID}" nonce="${N}">`);
    expect(pushed(out)).toEqual(EXPECTED);
  });

  it("streams: same result wherever the document is cut", () => {
    for (let cut = 1; cut < DOC.length; cut++) {
      const d = new NextScriptDeferrer();
      const out = d.push(DOC.slice(0, cut)) + d.push(DOC.slice(cut)) + d.flush();
      expect(pushed(out), `cut ${cut}`).toEqual(EXPECTED);
      expect(out.split(`id="${BOOT_LOADER_ID}"`), `cut ${cut}`).toHaveLength(2);
      expect(out).not.toMatch(/rel="preload" as="script"/);
    }
  });

  it("leaves a document without Next scripts unchanged", () => {
    const html = `<html><head></head><body><p>a < b</p><script>if(a<b){}</script></body></html>`;
    expect(deferNextScripts(html)).toBe(html);
  });
});

describe("isMarketingDocumentPath", () => {
  const cases: Array<[string, boolean]> = [
    ["/de-CH", true],
    ["/de-CH/", true],
    ["/fr-CH?utm_source=x", true],
    ["/de-CH/pricing", true],
    ["/it-CH/help", true],
    ["/de-CH/privacy", true],
    ["/de-CH/terms", true],
    ["/de-CH/imprint", true],
    ["/de-CH/signature-requirements", true],
    ["/de-CH/vorlagen", true],
    ["/de-CH/vorlagen/einschreiben-online", true],
    ["/", false],
    ["/xx-XX", false],
    ["/de-CH/draft/new", false],
    ["/de-CH/draft/abc/review", false],
    ["/de-CH/resume/token", false],
    ["/de-CH/admin", false],
    ["/de-CH/checkout", false],
    ["/de-CH/pricing/extra", false],
    ["/de-CH/vorlagen/a/b", false],
  ];
  it.each(cases)("%s -> %s", (url, expected) => {
    expect(isMarketingDocumentPath(url, routing.locales)).toBe(expected);
  });
});

/* ---------- Loader in a minimal DOM ---------- */

function loaderSandbox(withPaintTiming: boolean) {
  const timers: { at: number; fn: () => void }[] = [];
  let now = 0;
  const appended: Record<string, unknown>[] = [];
  const listened: string[] = [];
  let paint: ((l: { getEntries: () => { name: string }[] }) => void) | null = null;
  const self: Record<string, unknown> = {
    requestAnimationFrame: (fn: () => void) => timers.push({ at: now + 16, fn }),
    addEventListener: (t: string) => listened.push(t),
  };
  const ctx = {
    self,
    document: {
      currentScript: { nonce: N },
      head: { appendChild: (e: Record<string, unknown>) => appended.push(e) },
      createElement: () => ({}),
      addEventListener: (t: string) => listened.push(t),
    },
    setTimeout: (fn: () => void, ms: number) => timers.push({ at: now + ms, fn }),
    PerformanceObserver: withPaintTiming
      ? class {
          constructor(cb: typeof paint) {
            paint = cb;
          }
          observe() {}
        }
      : undefined,
  };
  vm.runInNewContext(BOOT_LOADER, ctx);
  const advance = (ms: number) => {
    const end = now + ms;
    for (;;) {
      timers.sort((x, y) => x.at - y.at);
      const t = timers[0];
      if (!t || t.at > end) break;
      now = t.at;
      timers.shift();
      t.fn();
    }
    now = end;
  };
  const fcp = () => paint?.({ getEntries: () => [{ name: "first-contentful-paint" }] });
  const boot = self.__epistoJs as { push: (...x: unknown[]) => void };
  return { appended, advance, fcp, boot, listened };
}

describe("boot loader", () => {
  it("starts the scripts right after first paint, in order, with the nonce", () => {
    const s = loaderSandbox(true);
    s.boot.push(
      ["/_next/static/chunks/a.js", "", "", ""],
      ["/_next/static/chunks/webpack.js", "_R_", "", ""],
    );
    s.advance(1000);
    expect(s.appended).toHaveLength(0);
    s.fcp();
    s.advance(10);
    expect(s.appended).toHaveLength(0);
    s.advance(30);
    expect(s.appended.map((e) => [e.src, e.id ?? "", e.async, e.nonce])).toEqual([
      ["/_next/static/chunks/a.js", "", true, N],
      ["/_next/static/chunks/webpack.js", "_R_", true, N],
    ]);
    s.boot.push(["/_next/static/chunks/late.js", "", "", ""]);
    expect(s.appended).toHaveLength(3);
    s.advance(5000);
    expect(s.appended).toHaveLength(3);
  });

  it("without paint timing starts at 3 s and never listens to user events (no replay)", () => {
    const s = loaderSandbox(false);
    s.boot.push(["/_next/static/chunks/a.js", "", "", ""]);
    s.advance(2900);
    expect(s.appended).toHaveLength(0);
    s.advance(300);
    expect(s.appended).toHaveLength(1);
    expect(s.listened).toEqual([]);
    expect(BOOT_LOADER).not.toMatch(
      /addEventListener|dispatchEvent|\.click\(|requestSubmit/,
    );
  });
});

/* ---------- Server hook ---------- */

const require = createRequire(import.meta.url);
const compression = require("next/dist/compiled/compression") as () => (
  req: http.IncomingMessage,
  res: http.ServerResponse,
  next: () => void,
) => void;

async function withServer(
  handler: (req: http.IncomingMessage, res: http.ServerResponse) => void,
  run: (port: number) => Promise<void>,
) {
  installDeferNextScripts();
  const compress = compression();
  const server = http.createServer((req, res) => {
    compress(req, res, () => {});
    handler(req, res);
  });
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  try {
    await run((server.address() as { port: number }).port);
  } finally {
    server.close();
  }
}

function rawGet(port: number, path: string, headers: Record<string, string>) {
  return new Promise<{ status: number; headers: http.IncomingHttpHeaders; body: Buffer }>(
    (resolve, reject) => {
      http
        .get({ host: "127.0.0.1", port, path, headers }, (res) => {
          const parts: Buffer[] = [];
          res.on("data", (c: Buffer) => parts.push(c));
          res.on("end", () =>
            resolve({
              status: res.statusCode ?? 0,
              headers: res.headers,
              body: Buffer.concat(parts),
            }),
          );
        })
        .on("error", reject);
    },
  );
}

const decode = (r: { headers: http.IncomingHttpHeaders; body: Buffer }) =>
  (r.headers["content-encoding"] === "gzip" ? zlib.gunzipSync(r.body) : r.body).toString(
    "utf8",
  );

describe("server hook", () => {
  it("rewrites streamed marketing HTML only; app routes, RSC and encoded bodies pass untouched", async () => {
    const bytes = Buffer.from(DOC, "utf8");
    const umlaut = bytes.indexOf(Buffer.from("ü", "utf8")) + 1; // cut inside a UTF-8 character
    const cuts = [37, 400, 401, umlaut, bytes.length - 30].sort((a, b) => a - b);
    const gz = zlib.gzipSync(bytes);
    await withServer(
      (req, res) => {
        res.setHeader("Content-Type", "text/html; charset=utf-8");
        res.setHeader("ETag", '"orig"');
        if (req.url === "/de-CH/pricing?gz=1") {
          res.setHeader("Content-Encoding", "gzip");
          res.end(gz);
          return;
        }
        res.flushHeaders();
        let at = 0;
        for (const c of cuts) {
          res.write(new Uint8Array(bytes.subarray(at, c)));
          at = c;
        }
        res.end(bytes.subarray(at));
      },
      async (port) => {
        for (const enc of ["gzip", "identity"]) {
          for (const path of ["/de-CH", "/de-CH/vorlagen/einschreiben-online"]) {
            const r = await rawGet(port, path, {
              accept: "text/html",
              "accept-encoding": enc,
            });
            const body = decode(r);
            expect(r.status).toBe(200);
            expect(pushed(body), `${path} ${enc}`).toEqual(EXPECTED);
            expect(body).toContain("Kündigung per Einschreiben — Zürich");
            expect(body.endsWith("</body></html>")).toBe(true);
            expect(r.headers.etag).toBeUndefined();
          }
        }
        const app = await rawGet(port, "/de-CH/draft/new", {
          accept: "text/html",
          "accept-encoding": "identity",
        });
        expect(decode(app), "application route keeps Next's loading").toBe(DOC);
        const rsc = await rawGet(port, "/de-CH", {
          accept: "*/*",
          rsc: "1",
          "accept-encoding": "identity",
        });
        expect(decode(rsc)).toBe(DOC);
        const pre = await rawGet(port, "/de-CH/pricing?gz=1", {
          accept: "text/html",
          "accept-encoding": "gzip",
        });
        expect(pre.body.equals(gz)).toBe(true);
        expect(pre.headers.etag).toBe('"orig"');
      },
    );
  });
});
