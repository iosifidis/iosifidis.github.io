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
  const searchResults = document.getElementById("search-results");
  let searchIndex = null;

  if (searchDialog && openSearchBtn && searchInput && searchResults && searchResultsWrap) {
    openSearchBtn.addEventListener("click", async () => {
      searchDialog.showModal();
      searchInput.focus();
      if (!searchIndex) {
        try {
          const res = await fetch("/index.json");
          searchIndex = await res.json();
        } catch (_) {
          searchIndex = [];
        }
      }
    });

    closeSearchBtn?.addEventListener("click", () => searchDialog.close());
    searchDialog.addEventListener("click", (e) => {
      if (e.target === searchDialog) searchDialog.close();
    });

    searchInput.addEventListener("input", () => {
      const q = searchInput.value.trim().toLowerCase();
      searchResults.innerHTML = "";
      if (!q || !searchIndex) {
        searchResultsWrap.hidden = true;
        return;
      }
      searchResultsWrap.hidden = false;
      const matches = searchIndex
        .filter((item) => item.title.toLowerCase().includes(q) || item.summary.toLowerCase().includes(q))
        .slice(0, 12);
      if (!matches.length) {
        const li = document.createElement("li");
        li.style.paddingBlock = "0.75rem";
        li.textContent = "Δεν βρέθηκαν αποτελέσματα.";
        searchResults.appendChild(li);
        return;
      }
      matches.forEach((item) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.href = item.url;
        const titleSpan = document.createElement("span");
        titleSpan.textContent = item.title;
        const dateSpan = document.createElement("span");
        dateSpan.className = "spotlight-res-date";
        dateSpan.textContent = item.date;
        a.appendChild(titleSpan);
        a.appendChild(dateSpan);
        li.appendChild(a);
        searchResults.appendChild(li);
      });
    });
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

    prevBtn?.addEventListener("click", () => step(-1));
    nextBtn?.addEventListener("click", () => step(1));

    markers.forEach((btn, i) => {
      btn.addEventListener("click", () => {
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
  });
})();
