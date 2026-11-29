export function initHero() {
  const usedHeroUrls = new Set();
  const heroPoolEl = document.getElementById("hero-pool");
  if (!heroPoolEl) return usedHeroUrls;

  try {
    const pool = JSON.parse(heroPoolEl.textContent);
    const cards = Array.from(document.querySelectorAll(".hero-grid .hero-card"));
    if (Array.isArray(pool) && pool.length >= 4 && cards.length === 4) {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      cards.forEach((card, idx) => {
        const item = pool[idx];
        if (item?.url) usedHeroUrls.add(item.url);
        const link = card.querySelector(".hero-link");
        const oldMedia = card.querySelector(".hero-img");
        const overlay = card.querySelector(".hero-overlay");
        if (!link || !overlay || !item) return;

        link.href = item.url;
        if (item.image) {
          if (oldMedia && oldMedia.tagName === "IMG") {
            oldMedia.src = item.image;
            oldMedia.alt = item.title;
          } else if (oldMedia) {
            const img = document.createElement("img");
            img.src = item.image;
            img.alt = item.title;
            img.className = "hero-img";
            oldMedia.replaceWith(img);
          }
        } else if (oldMedia && oldMedia.tagName === "IMG") {
          const ph = document.createElement("div");
          ph.className = "hero-img hero-placeholder";
          oldMedia.replaceWith(ph);
        }

        let badge = overlay.querySelector(".cat-badge");
        if (item.category) {
          if (!badge) {
            badge = document.createElement("span");
            badge.className = "cat-badge";
            overlay.prepend(badge);
          }
          badge.textContent = item.category;
        } else if (badge) {
          badge.remove();
        }

        const titleEl = overlay.querySelector(".hero-title");
        if (titleEl) titleEl.textContent = item.title;

        const metaEl = overlay.querySelector(".hero-meta");
        if (metaEl) {
          const authorSpan = metaEl.querySelector("span");
          const timeEl = metaEl.querySelector("time");
          if (authorSpan) authorSpan.textContent = item.author;
          if (timeEl) {
            timeEl.setAttribute("datetime", item.datetime);
            timeEl.textContent = item.date;
          }
        }
      });
    }
  } catch (_) {}

  return usedHeroUrls;
}

export function initFooterLucky() {
  const luckyListEl = document.getElementById("footer-lucky-list");
  if (!luckyListEl) return;

  const indexUrl = luckyListEl.dataset.indexUrl || "/index.json";
  let loaded = false;

  async function populate() {
    if (loaded) return;
    loaded = true;
    try {
      const res = await fetch(indexUrl);
      if (!res.ok) return;
      const pool = await res.json();
      if (!Array.isArray(pool) || pool.length < 3) return;
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
      luckyListEl.innerHTML = "";
      pool.slice(0, 3).forEach((item) => {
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
        luckyListEl.appendChild(li);
      });
    } catch (_) {}
  }

  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          io.disconnect();
          populate();
        }
      },
      { rootMargin: "200px" }
    );
    io.observe(luckyListEl);
  } else {
    populate();
  }
}
