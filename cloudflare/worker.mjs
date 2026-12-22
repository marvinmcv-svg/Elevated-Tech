// Worker entry: OpenNext's worker, plus byte ranges for the films.
// Workers static assets answer Range requests with the whole file (200), and Safari on iPhone
// only plays video from servers that answer 206. `run_worker_first` in wrangler.jsonc sends
// /media/films/* here; every other path behaves as before.
import openNext from "../.open-next/worker.js";
import sizes from "./film-sizes.json";
export * from "../.open-next/worker.js";

/** Parses a single `bytes=` range. Null means "send the whole file". */
function parseRange(header, size) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header ?? "");
  if (!m || (!m[1] && !m[2])) return null;
  const start = m[1] ? Number(m[1]) : Math.max(0, size - Number(m[2]));
  const end = m[1] && m[2] ? Math.min(Number(m[2]), size - 1) : size - 1;
  if (m[1] && m[2] && Number(m[2]) < start) return null;
  return { start, end, ok: start < size };
}

async function copyRange(body, writable, start, end) {
  const reader = body.getReader();
  const writer = writable.getWriter();
  let at = 0;
  try {
    while (at <= end) {
      const { done, value } = await reader.read();
      if (done) break;
      const from = Math.max(0, start - at);
      const to = Math.min(value.length, end + 1 - at);
      if (from < to) await writer.write(value.subarray(from, to));
      at += value.length;
    }
    await writer.close();
  } catch {
    // The viewer seeked or left: nothing to report.
    await writer.abort().catch(() => {});
  } finally {
    await reader.cancel().catch(() => {});
  }
}

async function film(request, env, ctx) {
  const asked = request.headers.get("range");
  const headers = new Headers(request.headers);
  headers.delete("range");
  // A compressed body would have no usable length.
  headers.set("accept-encoding", "identity");
  const res = await env.ASSETS.fetch(new Request(request.url, { method: request.method, headers }));
  const out = new Headers(res.headers);
  if (res.status !== 200) return res;
  out.set("accept-ranges", "bytes");
  const ifRange = request.headers.get("if-range");
  const size = sizes[new URL(request.url).pathname];
  const range =
    request.method === "GET" && size && (!ifRange || ifRange === res.headers.get("etag")) ? parseRange(asked, size) : null;
  if (!range) return new Response(res.body, { status: 200, headers: out });
  if (!range.ok) {
    await res.body?.cancel();
    out.set("content-range", `bytes */${size}`);
    out.delete("content-length");
    return new Response(null, { status: 416, headers: out });
  }
  const length = range.end - range.start + 1;
  out.set("content-range", `bytes ${range.start}-${range.end}/${size}`);
  out.set("content-length", String(length));
  const { readable, writable } = new FixedLengthStream(length);
  ctx.waitUntil(copyRange(res.body, writable, range.start, range.end));
  return new Response(readable, { status: 206, headers: out });
}

const worker = {
  fetch(request, env, ctx) {
    if (new URL(request.url).pathname.startsWith("/media/films/")) return film(request, env, ctx);
    return openNext.fetch(request, env, ctx);
  },
};
export default worker;
