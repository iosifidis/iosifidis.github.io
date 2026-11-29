export function initViews() {
  const viewArticle = document.querySelector("[data-view-hit][data-view-slug]");
  if (viewArticle) {
    const hitBase = viewArticle.dataset.viewHit;
    const slug = viewArticle.dataset.viewSlug;
    const seenKey = `iblog_viewed:${slug}`;
    if (hitBase && slug && !sessionStorage.getItem(seenKey)) {
      sessionStorage.setItem(seenKey, "1");
      fetch(`${hitBase}?slug=${encodeURIComponent(slug)}`, { method: "POST", keepalive: true }).catch(() => {});
    }
  }

  const popularListEl = document.getElementById("footer-popular-list");
  const viewsEndpoint = (popularListEl?.dataset.viewsEndpoint || "").replace(/\/+$/, "");
  const indexUrl = popularListEl?.dataset.indexUrl || "/index.json";
  if (!popularListEl || !viewsEndpoint) return;

  let loaded = false;
  async function loadTop() {
    if (loaded) return;
    loaded = true;
    try {
      const [topRes, postsRes] = await Promise.all([
        fetch(`${viewsEndpoint}/top?limit=3`),
        fetch(indexUrl),
      ]);
      if (!topRes.ok || !postsRes.ok) return;
      const topItems = await topRes.json();
      const posts = await postsRes.json();
      if (!Array.isArray(topItems) || !topItems.length || !Array.isArray(posts)) return;

      const bySlug = new Map(posts.map((p) => [p.slug, p]));
      const matched = topItems.map((t) => bySlug.get(t.slug)).filter(Boolean).slice(0, 3);
      if (!matched.length) return;

      popularListEl.innerHTML = "";
      matched.forEach((item) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = item.url;
        a.className = "footer-post-item";
        if (item.image) {
          const img = document.createElement("img");
          img.src = item.image;
          img.alt = item.title;
          img.loading = "lazy";
          a.appendChild(img);
        }
        const info = document.createElement("div");
        const title = document.createElement("span");
        title.className = "footer-post-title";
        title.textContent = item.title;
        const time = document.createElement("time");
        time.textContent = item.date;
        info.appendChild(title);
        info.appendChild(time);
        a.appendChild(info);
        li.appendChild(a);
        popularListEl.appendChild(li);
      });
    } catch (_) {}
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          loadTop();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(popularListEl);
  } else {
    loadTop();
  }
}
