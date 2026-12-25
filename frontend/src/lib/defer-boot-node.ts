/**
 * Server hook for `defer-boot.ts` (see that module's header for the purpose).
 *
 * Where: the standalone Next server (`node server.js`) renders every page per
 * request (CSP nonce), streamed. Next has no option to defer its scripts and
 * the proxy (middleware) does not see page bodies, so the rewrite applies to
 * the HTTP response itself, installed once at startup by `instrumentation.ts`
 * (same process as rendering, no deployment change). Only marketing document
 * requests are touched (`isMarketingDocumentPath`); application routes keep
 * Next's default script loading.
 *
 * How: for each GET document request (neither RSC nor prefetch), `res.write`
 * and `res.end` become accessors on the instance. While the response is not
 * HTML they return the original function, so any compression layer installed
 * earlier captures the raw socket write and registers "below" through the
 * setter. Once the render sets Content-Type text/html they return the
 * rewriting writer, which decodes UTF-8 (split chunks handled), rewrites, then
 * hands the text on. Any other response (RSC, JSON, images, static files)
 * passes untouched.
 *
 * Encoding: only a response without an application-set Content-Encoding (or
 * "identity") is rewritten; an already-encoded body passes byte for byte.
 * `writeHead` is an accessor too, so the decision is taken when headers are
 * sent. A rewritten response loses ETag, Content-Length and Content-MD5 (they
 * described the original body). Production compression happens in nginx.
 *
 * Switch: EPISTO_DEFER_JS=0 disables the install (Next's default behaviour).
 * Ported from ark-fid.ch (src/lib/defer-next-scripts-node.ts).
 */
import http from "node:http";
import { StringDecoder } from "node:string_decoder";

import { isMarketingDocumentPath, NextScriptDeferrer } from "./defer-boot";
import { routing } from "../i18n/routing";

const INSTALLED = Symbol.for("episto.deferBoot.installed");
const RAW_WRITE = http.ServerResponse.prototype.write as unknown as WriteFn;

type WriteFn = (chunk?: unknown, encoding?: unknown, cb?: unknown) => boolean;
type EndFn = (chunk?: unknown, encoding?: unknown, cb?: unknown) => http.ServerResponse;
type WriteHeadFn = (...args: unknown[]) => http.ServerResponse;

/** Headers that describe the original body: wrong once the HTML is rewritten. */
const STALE_ON_REWRITE = ["content-length", "etag", "content-md5"] as const;

function isDocumentRequest(req: http.IncomingMessage): boolean {
  if (req.method !== "GET") return false;
  const h = req.headers;
  if (h["rsc"] || h["next-router-prefetch"] || h["next-router-state-tree"]) return false;
  const url = req.url ?? "";
  if (url.startsWith("/_next/") || url.startsWith("/api/")) return false;
  if (!isMarketingDocumentPath(url, routing.locales)) return false;
  const accept = String(h["accept"] ?? "");
  return accept === "" || accept.includes("text/html") || accept.includes("*/*");
}

function toBuffer(chunk: unknown, encoding: unknown): Buffer {
  if (Buffer.isBuffer(chunk)) return chunk;
  if (typeof chunk === "string")
    return Buffer.from(
      chunk,
      typeof encoding === "string" ? (encoding as BufferEncoding) : "utf8",
    );
  if (chunk instanceof Uint8Array)
    return Buffer.from(chunk.buffer, chunk.byteOffset, chunk.byteLength);
  return Buffer.from(String(chunk ?? ""));
}

/** Installs the rewrite on one response. Exported for tests. */
export function wrapResponse(req: http.IncomingMessage, res: http.ServerResponse): void {
  if (!isDocumentRequest(req)) return;
  const below: { write: WriteFn; end: EndFn } = {
    write: res.write as unknown as WriteFn,
    end: res.end as unknown as EndFn,
  };
  let mode: "idle" | "rewrite" | "pass" = "idle";
  const decoder = new StringDecoder("utf8");
  const deferrer = new NextScriptDeferrer();

  const htmlType = () => /^text\/html/i.test(String(res.getHeader("content-type") ?? ""));
  const isHtml = () =>
    mode === "rewrite" ||
    (mode === "idle" && htmlType() && res.statusCode !== 304 && res.statusCode !== 206);

  /** Decides once, before headers are sent when possible: rewrite, or pass through untouched. */
  const decide = () => {
    if (mode !== "idle") return;
    const encoding = String(res.getHeader("content-encoding") ?? "identity")
      .trim()
      .toLowerCase();
    if (
      !htmlType() ||
      res.statusCode === 206 ||
      res.statusCode === 304 ||
      res.hasHeader("content-range") ||
      // Body already encoded by the application: decoding it as UTF-8 would corrupt it.
      (encoding !== "" && encoding !== "identity") ||
      // Headers sent without passing here: original encoding unknown, nothing is touched.
      res.headersSent
    ) {
      mode = "pass";
      return;
    }
    for (const name of STALE_ON_REWRITE) res.removeHeader(name);
    mode = "rewrite";
  };

  const start = decide;

  // writeHead: called by flushHeaders/_implicitHeader, before a compression header listener (which
  // registers "below" through the setter and calls back here: the second call goes to the original writeHead).
  const originalWriteHead = res.writeHead as unknown as WriteHeadFn;
  let belowWriteHead: WriteHeadFn = originalWriteHead;
  let inWriteHead = false;
  const writeHead: WriteHeadFn = function (...args) {
    if (inWriteHead) return originalWriteHead.apply(res, args);
    inWriteHead = true;
    try {
      if (mode === "idle" && !res.headersSent) {
        const last = args[args.length - 1];
        if (Array.isArray(last)) {
          mode = "pass"; // raw headers: nothing is touched
        } else if (last && typeof last === "object") {
          // Headers passed to writeHead: set first, to decide on the complete state.
          for (const [name, value] of Object.entries(last as Record<string, unknown>)) {
            if (value !== undefined)
              res.setHeader(name, value as string | number | readonly string[]);
          }
          args = args.slice(0, -1);
        }
        if (typeof args[0] === "number") res.statusCode = args[0];
        decide();
      }
      return belowWriteHead.apply(res, args);
    } finally {
      inWriteHead = false;
    }
  };

  const write: WriteFn = function (this: http.ServerResponse, chunk, encoding, cb) {
    start();
    if (mode === "pass") return below.write.call(res, chunk, encoding, cb);
    const callback = typeof encoding === "function" ? encoding : cb;
    const out = deferrer.push(decoder.write(toBuffer(chunk, encoding)));
    if (!out) {
      if (typeof callback === "function") process.nextTick(callback as () => void);
      return true;
    }
    const buf = Buffer.from(out, "utf8");
    // Without compression the callback follows the socket write. Next's compression only takes
    // (chunk, encoding): the callback then runs after the hand-off (Next passes none).
    if (below.write === RAW_WRITE) return below.write.call(res, buf, undefined, callback);
    const ok = below.write.call(res, buf);
    if (typeof callback === "function") process.nextTick(callback as () => void);
    return ok;
  };

  const end: EndFn = function (this: http.ServerResponse, chunk, encoding, cb) {
    start();
    if (mode === "pass") return below.end.call(res, chunk, encoding, cb);
    let callback = cb;
    let data = chunk;
    if (typeof chunk === "function") {
      callback = chunk;
      data = undefined;
    } else if (typeof encoding === "function") {
      callback = encoding;
    }
    const text =
      (data === undefined || data === null
        ? ""
        : decoder.write(toBuffer(data, encoding))) + decoder.end();
    const out = deferrer.push(text) + deferrer.flush();
    // Next's compression does not accept a callback as first argument: the callback follows "finish".
    if (typeof callback === "function") res.once("finish", callback as () => void);
    return out ? below.end.call(res, Buffer.from(out, "utf8")) : below.end.call(res);
  };

  Object.defineProperty(res, "writeHead", {
    configurable: true,
    get: () => writeHead,
    set: (fn: WriteHeadFn) => {
      belowWriteHead = fn;
    },
  });
  Object.defineProperty(res, "write", {
    configurable: true,
    get: () => (isHtml() ? write : below.write),
    set: (fn: WriteFn) => {
      below.write = fn;
    },
  });
  Object.defineProperty(res, "end", {
    configurable: true,
    get: () => (isHtml() ? end : below.end),
    set: (fn: EndFn) => {
      below.end = fn;
    },
  });
}

/** Global install, once per process: every HTTP request received goes through `wrapResponse`. */
export function installDeferNextScripts(): boolean {
  if (process.env.EPISTO_DEFER_JS === "0") return false;
  const proto = http.Server.prototype as unknown as Record<string | symbol, unknown> & {
    emit: (this: http.Server, event: string | symbol, ...args: unknown[]) => boolean;
  };
  if (proto[INSTALLED]) return true;
  proto[INSTALLED] = true;
  const emit = proto.emit;
  proto.emit = function (this: http.Server, event: string | symbol, ...args: unknown[]) {
    if (event === "request") {
      try {
        wrapResponse(args[0] as http.IncomingMessage, args[1] as http.ServerResponse);
      } catch (error) {
        console.error("[defer-boot] response left as is:", error);
      }
    }
    return emit.call(this, event, ...args);
  };
  return true;
}
