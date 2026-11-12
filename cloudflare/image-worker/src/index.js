/**
 * Junk Services Dubai — public, read-only image delivery for the R2 bucket.
 *
 * Serves https://<worker>.<account>.workers.dev/blog/<file> straight from R2
 * (object key = "blog/<file>", identical to the old /public path, so
 * filenames are preserved). Bytes are streamed untouched, so embedded image
 * metadata is preserved too.
 *
 * - GET/HEAD only; everything else is 405. No listing, no writes.
 * - Only keys under ALLOWED_PREFIXES with an image extension are served.
 * - Conditional requests (If-None-Match / If-Modified-Since) → 304, Range → 206.
 * - Long browser cache (Cache-Control from env) so repeat views don't hit the
 *   Worker at all — this matters on the Workers Free plan (100k req/day).
 * - Edge cache via the Cache API is used opportunistically; Cloudflare only
 *   guarantees it on custom domains, so on workers.dev it may be a no-op.
 */

const IMAGE_EXT_RE = /\.(?:webp|png|jpe?g|avif|gif|svg)$/i;

const CONTENT_TYPES = {
  webp: "image/webp",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  avif: "image/avif",
  gif: "image/gif",
  svg: "image/svg+xml",
};

export default {
  async fetch(request, env, ctx) {
    const method = request.method;
    if (method !== "GET" && method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405, headers: { Allow: "GET, HEAD" } });
    }

    const url = new URL(request.url);

    if (url.pathname === "/robots.txt") {
      // Images must stay crawlable for Google Images.
      return new Response("User-agent: *\nAllow: /blog/\nDisallow: /\n", {
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=86400" },
      });
    }

    let key;
    try {
      key = decodeURIComponent(url.pathname.slice(1));
    } catch {
      return notFound();
    }
    const prefixes = (env.ALLOWED_PREFIXES || "blog/").split(",").map((p) => p.trim()).filter(Boolean);
    if (!prefixes.some((p) => key.startsWith(p)) || !IMAGE_EXT_RE.test(key) || key.includes("..")) {
      return notFound();
    }

    // Opportunistic edge cache (full 200 GETs only; query string ignored).
    const cache = caches.default;
    const cacheKey = new Request(`${url.origin}${url.pathname}`, { method: "GET" });
    const isPlainGet = method === "GET" && !request.headers.has("range");
    if (isPlainGet) {
      try {
        const hit = await cache.match(cacheKey);
        if (hit) return conditional(request, hit);
      } catch {
        /* cache unavailable on this hostname — fall through to R2 */
      }
    }

    const object =
      method === "HEAD"
        ? await env.IMAGES.head(key)
        : await env.IMAGES.get(key, { onlyIf: request.headers, range: request.headers });

    if (!object) return notFound();

    const headers = new Headers();
    object.writeHttpMetadata(headers);
    if (!headers.has("content-type")) {
      headers.set("content-type", CONTENT_TYPES[key.split(".").pop().toLowerCase()] || "application/octet-stream");
    }
    headers.set("etag", object.httpEtag);
    headers.set("last-modified", object.uploaded.toUTCString());
    headers.set("cache-control", env.CACHE_CONTROL || "public, max-age=604800, stale-while-revalidate=86400");
    headers.set("accept-ranges", "bytes");
    headers.set("x-content-type-options", "nosniff");
    headers.set("access-control-allow-origin", "*");
    headers.set("timing-allow-origin", "*");

    if (method === "HEAD") {
      headers.set("content-length", String(object.size));
      return new Response(null, { status: 200, headers });
    }

    // onlyIf precondition failed → R2 returns metadata without a body.
    if (!("body" in object) || !object.body) {
      return new Response(null, { status: 304, headers });
    }

    if (object.range && request.headers.has("range")) {
      const { offset = 0, length = object.size - offset } = object.range;
      headers.set("content-range", `bytes ${offset}-${offset + length - 1}/${object.size}`);
      headers.set("content-length", String(length));
      return new Response(object.body, { status: 206, headers });
    }

    headers.set("content-length", String(object.size));
    const response = new Response(object.body, { status: 200, headers });
    if (isPlainGet) {
      try {
        ctx.waitUntil(cache.put(cacheKey, response.clone()));
      } catch {
        /* ignore */
      }
    }
    return response;
  },
};

function conditional(request, cached) {
  const etag = cached.headers.get("etag");
  const inm = request.headers.get("if-none-match");
  if (etag && inm && inm.split(",").some((t) => t.trim() === etag || t.trim() === "*")) {
    return new Response(null, { status: 304, headers: cached.headers });
  }
  return cached;
}

function notFound() {
  return new Response("Not Found", {
    status: 404,
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=60" },
  });
}
