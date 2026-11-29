// Feature-detect native Popover API; load polyfill only when missing.
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
}

(function () {
  const header = document.querySelector(".site-header");
  const inner = document.querySelector(".header-inner");
  const siteMenu = document.getElementById("site-menu");
  const dropdowns = Array.from(document.querySelectorAll(".nav-dropdown"));

  if (!header || !inner || !siteMenu) return;

  let isWide = false;
  let lastWidth = 0;

  function syncNavLayout() {
    const wasCollapsedOpen = !isWide && siteMenu.matches(":popover-open, .\\:popover-open");

    header.classList.add("is-measuring", "is-wide");
    dropdowns.forEach((li) => {
      const list = li.querySelector(".dropdown-list");
      if (list) {
        list.removeAttribute("popover");
        list.hidden = true;
      }
    });

    const fitsWide = inner.scrollWidth <= inner.clientWidth;
    isWide = fitsWide;

    if (fitsWide) {
      header.classList.add("is-wide");
      siteMenu.removeAttribute("popover");
      dropdowns.forEach((li) => {
        const trigger = li.querySelector(".dropdown-trigger");
        const list = li.querySelector(".dropdown-list");
        if (list && trigger) {
          list.setAttribute("popover", "auto");
          list.hidden = false;
          trigger.setAttribute("aria-expanded", "false");
        }
      });
    } else {
      header.classList.remove("is-wide");
      siteMenu.setAttribute("popover", "auto");
      dropdowns.forEach((li) => {
        const trigger = li.querySelector(".dropdown-trigger");
        const list = li.querySelector(".dropdown-list");
        if (list && trigger) {
          list.removeAttribute("popover");
          list.hidden = true;
          trigger.setAttribute("aria-expanded", "false");
        }
      });
      if (wasCollapsedOpen && typeof siteMenu.showPopover === "function") {
        try {
          siteMenu.showPopover();
        } catch (_) {}
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  }

  const ro = new ResizeObserver((entries) => {
    const width = entries[0]?.contentRect.width ?? inner.clientWidth;
    if (!isWide && width <= lastWidth) {
      lastWidth = width;
      return;
    }
    lastWidth = width;
    syncNavLayout();
  });

  ro.observe(header);
  ro.observe(siteMenu);
  syncNavLayout();

  // Dropdown behavior for both narrow disclosure and wide popover
  const supportsAnchorArea = typeof CSS !== "undefined" && CSS.supports("position-area", "block-end");

  dropdowns.forEach((li) => {
    const trigger = li.querySelector(".dropdown-trigger");
    const list = li.querySelector(".dropdown-list");
    if (!trigger || !list) return;

    let hoverPreview = false;

    trigger.addEventListener("click", (e) => {
      if (!isWide) {
        const nextHidden = !list.hidden;
        list.hidden = nextHidden;
        trigger.setAttribute("aria-expanded", String(!nextHidden));
      } else if (hoverPreview) {
        hoverPreview = false;
        e.preventDefault();
      }
    });

    list.addEventListener("toggle", (e) => {
      if (!isWide) return;
      const open = e.newState === "open";
      trigger.setAttribute("aria-expanded", String(open));
      if (!open) hoverPreview = false;

      if (open && !supportsAnchorArea) {
        if (list.classList.contains("mega-panel")) {
          list.style.top = `${header.getBoundingClientRect().bottom}px`;
          list.style.left = "";
        } else {
          const tRect = trigger.getBoundingClientRect();
          const lRect = list.getBoundingClientRect();
          let top = tRect.bottom + 6;
          if (top + lRect.height > window.innerHeight) {
            top = Math.max(8, tRect.top - lRect.height - 6);
          }
          const left = Math.max(8, Math.min(tRect.left, window.innerWidth - lRect.width - 8));
          list.style.top = `${top}px`;
          list.style.left = `${left}px`;
        }
      }
    });

    li.addEventListener("pointerenter", (e) => {
      if (!isWide || e.pointerType === "touch") return;
      if (!window.matchMedia("(hover: hover)").matches) return;
      if (!list.matches(":popover-open, .\\:popover-open") && typeof list.showPopover === "function") {
        hoverPreview = true;
        try {
          list.showPopover({ source: trigger });
        } catch (_) {
          try {
            list.showPopover();
          } catch (__) {}
        }
      }
    });

    li.addEventListener("pointerleave", () => {
      if (isWide && hoverPreview && typeof list.hidePopover === "function") {
        hoverPreview = false;
        try {
          list.hidePopover();
        } catch (_) {}
      }
    });

    li.addEventListener("focusout", (e) => {
      if (isWide && e.relatedTarget && !li.contains(e.relatedTarget) && typeof list.hidePopover === "function") {
        try {
          list.hidePopover();
        } catch (_) {}
      }
    });
  });

  // Full-Screen Spotlight Search using Hugo index.json
  const searchDialog = document.getElementById("search-dialog");
  const openSearchBtn = document.getElementById("open-search-btn");
  const closeSearchBtn = document.getElementById("close-search-btn");
  const searchInput = document.getElementById("search-input");
  const searchResultsWrap = document.getElementById("search-results-wrap");
  const searchResultsHeading = document.getElementById("search-results-heading");
  const searchResults = document.getElementById("search-results");
  const searchMoreWrap = document.getElementById("search-more-wrap");
  const searchMoreBtn = document.getElementById("search-more-btn");
  const searchIndexUrl = searchDialog?.dataset.searchIndex || "/index.json";
  let searchIndex = null;
  let searchIndexPromise = null;
  let currentMatches = [];
  let visibleCount = 20;

  function loadSearchIndex() {
    if (searchIndex) return Promise.resolve(searchIndex);
    if (!searchIndexPromise) {
      searchIndexPromise = fetch(searchIndexUrl)
        .then((res) => (res.ok ? res.json() : []))
        .then((data) => {
          searchIndex = Array.isArray(data) ? data : [];
          return searchIndex;
        })
        .catch(() => {
          searchIndex = [];
          return searchIndex;
        });
    }
    return searchIndexPromise;
  }

  function renderSearchResults() {
    searchResults.innerHTML = "";
    if (!currentMatches.length) {
      if (searchResultsHeading) searchResultsHeading.textContent = "Αποτελέσματα αναζήτησης (0)";
      if (searchMoreWrap) searchMoreWrap.hidden = true;
      const li = document.createElement("li");
      li.style.paddingBlock = "0.75rem";
      li.textContent = "Δεν βρέθηκαν αποτελέσματα.";
      searchResults.appendChild(li);
      return;
    }

    if (searchResultsHeading) {
      searchResultsHeading.textContent = `Αποτελέσματα αναζήτησης (${currentMatches.length})`;
    }

    currentMatches.slice(0, visibleCount).forEach((item) => {
      const li = document.createElement("li");
      const a = document.createElement("a");
      a.href = item.url;
      a.addEventListener("click", () => searchDialog.close());

      const mainDiv = document.createElement("div");
      mainDiv.className = "spotlight-res-main";

      const titleSpan = document.createElement("span");
      titleSpan.className = "spotlight-res-title";
      titleSpan.textContent = item.title;
      mainDiv.appendChild(titleSpan);

      if (item.summary) {
        const sumSpan = document.createElement("span");
        sumSpan.className = "spotlight-res-summary";
        sumSpan.textContent = item.summary;
        mainDiv.appendChild(sumSpan);
      }

      const dateSpan = document.createElement("span");
      dateSpan.className = "spotlight-res-date";
      dateSpan.textContent = item.date;

      a.appendChild(mainDiv);
      a.appendChild(dateSpan);
      li.appendChild(a);
      searchResults.appendChild(li);
    });

    if (searchMoreWrap && searchMoreBtn) {
      const remaining = currentMatches.length - visibleCount;
      if (remaining > 0) {
        searchMoreWrap.hidden = false;
        searchMoreBtn.textContent = `Εμφάνιση περισσότερων (+${Math.min(remaining, 20)} από ${remaining} ακόμα)`;
      } else {
        searchMoreWrap.hidden = true;
      }
    }
  }

  async function runSearch() {
    const q = searchInput.value.trim().toLowerCase();
    if (!q) {
      searchResultsWrap.hidden = true;
      searchResults.innerHTML = "";
      if (searchMoreWrap) searchMoreWrap.hidden = true;
      return;
    }
    const index = await loadSearchIndex();
    searchResultsWrap.hidden = false;
    visibleCount = 20;
    currentMatches = index.filter((item) => {
      const cats = Array.isArray(item.categories) ? item.categories.join(" ").toLowerCase() : "";
      return (
        item.title.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        cats.includes(q)
      );
    });
    renderSearchResults();
  }

  if (searchDialog && openSearchBtn && searchInput && searchResults && searchResultsWrap) {
    openSearchBtn.addEventListener("click", () => {
      searchDialog.showModal();
      searchInput.focus();
      loadSearchIndex();
    });

    closeSearchBtn?.addEventListener("click", () => searchDialog.close());
    searchDialog.addEventListener("click", (e) => {
      if (e.target === searchDialog) searchDialog.close();
    });

    searchInput.addEventListener("input", () => {
      runSearch();
    });

    searchInput.addEventListener("keydown", async (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        await runSearch();
        const firstLink = searchResults.querySelector("a");
        if (firstLink) firstLink.focus();
      }
    });

    searchMoreBtn?.addEventListener("click", () => {
      visibleCount += 20;
      renderSearchResults();
    });
  }

  // Randomize Hero 4-tile grid on each page load from recent posts pool
  const usedHeroUrls = new Set();
  const heroPoolEl = document.getElementById("hero-pool");
  if (heroPoolEl) {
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
              if (idx === 0) img.setAttribute("fetchpriority", "high");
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
  }

  // Featured Carousel (scroll-snap + looping via CSS order + settled-scroll status)
  document.querySelectorAll(".carousel").forEach((carousel) => {
    const track = carousel.querySelector(".carousel-track");
    const markersNav = carousel.querySelector(".carousel-markers");
    const statusEl = carousel.querySelector('[role="status"]');
    const prevBtn = carousel.querySelector('[data-direction="previous"]');
    const nextBtn = carousel.querySelector('[data-direction="next"]');
    if (!track) return;

    const slides = Array.from(track.children);
    const total = slides.length;
    if (total < 2) return;

    // Populate carousel with random posts excluding those shown in the 4-tile Hero
    const cPoolEl = carousel.querySelector("#carousel-pool");
    if (cPoolEl) {
      try {
        const raw = JSON.parse(cPoolEl.textContent);
        const filtered = Array.isArray(raw) ? raw.filter((item) => !usedHeroUrls.has(item.url)) : [];
        if (filtered.length >= total) {
          for (let i = filtered.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [filtered[i], filtered[j]] = [filtered[j], filtered[i]];
          }
          slides.forEach((slide, idx) => {
            const item = filtered[idx];
            const link = slide.querySelector(".spotlight-link");
            const oldMedia = slide.querySelector(".spotlight-img");
            const caption = slide.querySelector(".carousel-caption");
            if (!link || !caption || !item) return;

            link.href = item.url;
            if (item.image) {
              if (oldMedia && oldMedia.tagName === "IMG") {
                oldMedia.src = item.image;
                oldMedia.alt = item.title;
              } else if (oldMedia) {
                const img = document.createElement("img");
                img.src = item.image;
                img.alt = item.title;
                img.className = "spotlight-img";
                if (idx > 0) {
                  img.loading = "lazy";
                  img.setAttribute("fetchpriority", "low");
                }
                oldMedia.replaceWith(img);
              }
            } else if (oldMedia && oldMedia.tagName === "IMG") {
              const ph = document.createElement("div");
              ph.className = "spotlight-img hero-placeholder";
              oldMedia.replaceWith(ph);
            }

            let badge = caption.querySelector(".cat-badge");
            if (item.category) {
              if (!badge) {
                badge = document.createElement("span");
                badge.className = "cat-badge carousel-cat";
                caption.prepend(badge);
              }
              badge.textContent = item.category;
            } else if (badge) {
              badge.remove();
            }

            const titleEl = caption.querySelector(".spotlight-title");
            if (titleEl) titleEl.textContent = item.title;

            const timeEl = caption.querySelector("time");
            if (timeEl) {
              timeEl.setAttribute("datetime", item.datetime);
              timeEl.textContent = item.date;
            }
          });
        }
      } catch (_) {}
    }

    const canLoop = total >= 3;
    if (!CSS.supports("order: sibling-count()")) {
      track.style.setProperty("--children-count", String(total));
    }

    const markers = slides.map((slide, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.setAttribute("aria-label", slide.dataset.markerName || `Slide ${i + 1}`);
      if (i === 0) btn.setAttribute("aria-current", "true");
      markersNav?.appendChild(btn);
      return btn;
    });

    const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let currentIdx = 0;
    let settledIdx = 0;
    let pendingTarget = null;
    let pendingOriginLeft = null;
    let queuedDirection = null;
    let rafId = 0;
    let scrollTimer = 0;

    function visualSlides() {
      return Array.from(track.children).sort((a, b) => a.offsetLeft - b.offsetLeft);
    }

    function nearestIndex() {
      const center = track.scrollLeft + track.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      slides.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - center);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });
      return best;
    }

    function setActiveMarker(idx) {
      markers.forEach((m, i) => {
        if (i === idx) m.setAttribute("aria-current", "true");
        else m.removeAttribute("aria-current");
      });
      slides.forEach((s, i) => {
        s.classList.toggle("is-active", i === idx);
      });
    }

    function parkSlides(idx, lockOverflow = true) {
      if (!canLoop) return;
      const anchorSlide = slides[idx];
      const before = anchorSlide.offsetLeft;
      const prevSnap = track.style.scrollSnapType;
      track.style.scrollSnapType = "none";
      if (lockOverflow) track.style.overflowX = "hidden";
      if (idx === null) track.style.setProperty("--current", "initial");
      else track.style.setProperty("--current", String(idx));
      const delta = anchorSlide.offsetLeft - before;
      if (delta !== 0) track.scrollLeft += delta;
      track.style.scrollSnapType = prevSnap;
      if (lockOverflow) {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            track.style.overflowX = "";
          });
        });
      }
    }

    function scrollToSlide(idx, instant = false) {
      const target = slides[idx];
      if (!target) return;
      pendingTarget = idx;
      pendingOriginLeft = track.scrollLeft;
      setActiveMarker(idx);
      const left = target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2;
      track.scrollTo({ left, behavior: instant || reducedMotion() ? "instant" : "smooth" });
    }

    function onSettle() {
      if (pendingTarget !== null && Math.abs(track.scrollLeft - pendingOriginLeft) < 2 && currentIdx !== pendingTarget) {
        return;
      }
      const idx = nearestIndex();
      currentIdx = idx;
      pendingTarget = null;
      pendingOriginLeft = null;
      setActiveMarker(idx);
      if (canLoop) {
        parkSlides(idx, queuedDirection === null);
      }
      if (idx !== settledIdx) {
        settledIdx = idx;
        if (statusEl) statusEl.textContent = `Διαφάνεια ${idx + 1} από ${total}`;
      }
      if (queuedDirection !== null) {
        const dir = queuedDirection;
        queuedDirection = null;
        step(dir);
      }
    }

    function step(dir) {
      if (canLoop && track.style.getPropertyValue("--current") === "initial") {
        queuedDirection = dir;
        return;
      }
      const baseIdx = pendingTarget !== null ? pendingTarget : currentIdx;
      const ordered = visualSlides();
      const pos = ordered.indexOf(slides[baseIdx]);
      const nextPos = (pos + dir + ordered.length) % ordered.length;
      const nextIdx = slides.indexOf(ordered[nextPos]);
      scrollToSlide(nextIdx);
    }

    prevBtn?.addEventListener("click", () => {
      resetAutoAdvance();
      step(-1);
    });
    nextBtn?.addEventListener("click", () => {
      resetAutoAdvance();
      step(1);
    });

    markers.forEach((btn, i) => {
      btn.addEventListener("click", () => {
        resetAutoAdvance();
        if (i === currentIdx && pendingTarget === null) return;
        if (canLoop) {
          const anchor = slides[currentIdx];
          const before = anchor.offsetLeft;
          const prevSnap = track.style.scrollSnapType;
          track.style.scrollSnapType = "none";
          track.style.setProperty("--current", "initial");
          const delta = anchor.offsetLeft - before;
          if (delta !== 0) track.scrollLeft += delta;
          track.style.scrollSnapType = prevSnap;
        }
        scrollToSlide(i);
      });
    });

    track.addEventListener("scroll", () => {
      if (pendingTarget === null && !rafId) {
        rafId = requestAnimationFrame(() => {
          rafId = 0;
          const idx = nearestIndex();
          if (idx !== currentIdx) {
            currentIdx = idx;
            setActiveMarker(idx);
          }
        });
      }
      if (!("onscrollend" in window)) {
        clearTimeout(scrollTimer);
        scrollTimer = setTimeout(onSettle, 120);
      }
    }, { passive: true });

    if ("onscrollend" in window) {
      track.addEventListener("scrollend", onSettle);
    }

    if (canLoop) {
      track.style.setProperty("--current", "0");
      parkSlides(0, true);
    }
    setActiveMarker(0);

    // Auto-advance every 6s (pauses on hover, focus, hidden tab, or reduced motion)
    let autoTimer = 0;
    let isPaused = false;

    function startAutoAdvance() {
      clearInterval(autoTimer);
      if (reducedMotion() || isPaused || document.hidden) return;
      autoTimer = setInterval(() => {
        if (!isPaused && !document.hidden) step(1);
      }, 6000);
    }

    function resetAutoAdvance() {
      startAutoAdvance();
    }

    carousel.addEventListener("pointerenter", () => {
      isPaused = true;
      clearInterval(autoTimer);
    });
    carousel.addEventListener("pointerleave", () => {
      isPaused = false;
      startAutoAdvance();
    });
    carousel.addEventListener("focusin", () => {
      isPaused = true;
      clearInterval(autoTimer);
    });
    carousel.addEventListener("focusout", (e) => {
      if (!carousel.contains(e.relatedTarget)) {
        isPaused = false;
        startAutoAdvance();
      }
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) clearInterval(autoTimer);
      else startAutoAdvance();
    });

    startAutoAdvance();
  });

  // Footer "Αισθάνομαι τυχερός" (3 random posts on each page load)
  const luckyPoolEl = document.getElementById("footer-lucky-pool");
  const luckyListEl = document.getElementById("footer-lucky-list");
  if (luckyPoolEl && luckyListEl) {
    try {
      const pool = JSON.parse(luckyPoolEl.textContent);
      if (Array.isArray(pool) && pool.length >= 3) {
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
          time.setAttribute("datetime", item.datetime);
          time.textContent = item.date;
          info.appendChild(title);
          info.appendChild(time);
          a.appendChild(info);
          li.appendChild(a);
          luckyListEl.appendChild(li);
        });
      }
    } catch (_) {}
  }

  // Cloudflare Worker page view counter & live Top 3 popular posts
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
  if (popularListEl && viewsEndpoint) {
    Promise.all([
      fetch(`${viewsEndpoint}/top?limit=3`).then((r) => (r.ok ? r.json() : [])),
      fetch(indexUrl).then((r) => (r.ok ? r.json() : [])),
    ])
      .then(([topItems, posts]) => {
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
      })
      .catch(() => {});
  }

  // Add Copy button to article code blocks
  document.querySelectorAll(".article-content pre").forEach((pre) => {
    if (pre.parentElement?.classList.contains("code-block-wrap")) return;
    const wrap = document.createElement("div");
    wrap.className = "code-block-wrap";
    pre.parentNode.insertBefore(wrap, pre);
    wrap.appendChild(pre);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "code-copy-btn";
    btn.textContent = "Copy";
    btn.addEventListener("click", async () => {
      const codeText = pre.querySelector("code")?.innerText ?? pre.innerText;
      try {
        await navigator.clipboard.writeText(codeText);
        btn.textContent = "Αντιγράφηκε ✓";
        setTimeout(() => {
          btn.textContent = "Copy";
        }, 1800);
      } catch (_) {}
    });
    wrap.appendChild(btn);
  });
})();
