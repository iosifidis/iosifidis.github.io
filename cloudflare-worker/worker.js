/**
 * Cloudflare Worker for iBlog page view counter & Top Popular Posts (D1-backed).
 *
 * Bindings required in Cloudflare Dashboard:
 *   - D1 Database binding name: DB
 *
 * Table schema (run once in Cloudflare D1 Console):
 *   CREATE TABLE IF NOT EXISTS page_views (
 *     slug TEXT PRIMARY KEY,
 *     views INTEGER NOT NULL DEFAULT 0,
 *     updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
 *   );
 *
 * Endpoints:
 *   - POST /hit?slug=/2026/11/example.html/   -> atomic increment (rate-limited per IP)
 *   - GET  /top?limit=3                       -> top N posts sorted by views
 *   - GET  /stats                             -> total views + top 50 posts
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

async function isRateLimited(request, slug) {
  const ip = request.headers.get("CF-Connecting-IP") || "unknown";
  const cache = caches.default;
  const keyUrl = `https://rate-limit.internal/${encodeURIComponent(ip)}/${encodeURIComponent(slug)}`;
  const cached = await cache.match(keyUrl);
  if (cached) return true;
  await cache.put(
    keyUrl,
    new Response("1", { headers: { "Cache-Control": "max-age=30" } })
  );
  return false;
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

      const slug = "/" + rawSlug.replace(/^\/iblog\//, "").replace(/^\/+/, "");
      if (await isRateLimited(request, slug)) {
        return jsonResponse({ slug, rateLimited: true }, 200, request);
      }

      const row = await env.DB.prepare(
        `INSERT INTO page_views (slug, views, updated_at)
         VALUES (?, 1, CURRENT_TIMESTAMP)
         ON CONFLICT(slug) DO UPDATE SET
           views = views + 1,
           updated_at = CURRENT_TIMESTAMP
         RETURNING views`
      )
        .bind(slug)
        .first();

      return jsonResponse({ slug, views: row?.views ?? 1 }, 200, request);
    }

    if (url.pathname === "/top" && request.method === "GET") {
      const limit = Math.min(Math.max(Number(url.searchParams.get("limit") || "3"), 1), 100);
      const { results } = await env.DB.prepare(
        "SELECT slug, views FROM page_views ORDER BY views DESC LIMIT ?"
      )
        .bind(limit)
        .all();

      return jsonResponse(results || [], 200, request, {
        "Cache-Control": "public, max-age=60",
      });
    }

    if (url.pathname === "/stats" && request.method === "GET") {
      const totalRow = await env.DB.prepare(
        "SELECT COUNT(*) AS pages, COALESCE(SUM(views), 0) AS total_views FROM page_views"
      ).first();
      const { results } = await env.DB.prepare(
        "SELECT slug, views, updated_at FROM page_views ORDER BY views DESC LIMIT 50"
      ).all();

      return jsonResponse(
        {
          pages: totalRow?.pages ?? 0,
          totalViews: totalRow?.total_views ?? 0,
          top: results || [],
        },
        200,
        request,
        { "Cache-Control": "public, max-age=30" }
      );
    }

    return jsonResponse({ error: "Not found" }, 404, request);
  },
};
