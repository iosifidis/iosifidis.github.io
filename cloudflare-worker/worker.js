/**
 * Cloudflare Worker for iBlog page view counter & Top Popular Posts.
 *
 * Bindings required in Cloudflare Dashboard:
 *   - KV Namespace binding name: VIEWS
 *
 * Endpoints:
 *   - POST /hit?slug=/2026/11/example.html/   -> increments view count
 *   - GET  /top?limit=3                       -> returns top N posts sorted by views
 */

const ALLOWED_ORIGINS = new Set([
  "https://iosifidis.github.io",
  "https://iosifidis.gr",
  "https://www.iosifidis.gr",
]);

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  const allowOrigin = ALLOWED_ORIGINS.has(origin) ? origin : "https://iosifidis.github.io";
  return {
    "Access-Control-Allow-Origin": allowOrigin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function jsonResponse(data, status, request, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      ...corsHeaders(request),
      ...extraHeaders,
    },
  });
}

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    const url = new URL(request.url);

    if (url.pathname === "/hit" && request.method === "POST") {
      const rawSlug = (url.searchParams.get("slug") || "").trim();
      if (!rawSlug || rawSlug.length > 300) {
        return jsonResponse({ error: "Invalid slug" }, 400, request);
      }

      // Normalize: strip /iblog prefix if ever sent, ensure leading slash
      const slug = "/" + rawSlug.replace(/^\/iblog\//, "").replace(/^\/+/, "");
      const key = `views:${slug}`;
      const current = Number((await env.VIEWS.get(key)) || "0");
      const next = current + 1;
      await env.VIEWS.put(key, String(next));

      return jsonResponse({ slug, views: next }, 200, request);
    }

    if (url.pathname === "/top" && request.method === "GET") {
      const limit = Math.min(Math.max(Number(url.searchParams.get("limit") || "3"), 1), 100);
      const entries = [];
      let cursor;

      do {
        const list = await env.VIEWS.list({ prefix: "views:", cursor });
        const values = await Promise.all(list.keys.map((k) => env.VIEWS.get(k.name)));
        list.keys.forEach((k, i) => {
          entries.push({
            slug: k.name.slice("views:".length),
            views: Number(values[i] || "0"),
          });
        });
        cursor = list.list_complete ? undefined : list.cursor;
      } while (cursor);

      entries.sort((a, b) => b.views - a.views);

      return jsonResponse(entries.slice(0, limit), 200, request, {
        "Cache-Control": "public, max-age=60",
      });
    }

    return jsonResponse({ error: "Not found" }, 404, request);
  },
};
