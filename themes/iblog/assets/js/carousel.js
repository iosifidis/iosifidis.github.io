export function initCarousel(usedHeroUrls = new Set()) {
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
      track.style.setProperty("--current", String(idx));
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

    function scrollToSlide(idx) {
      const target = slides[idx];
      if (!target) return;
      pendingTarget = idx;
      pendingOriginLeft = track.scrollLeft;
      setActiveMarker(idx);
      const left = target.offsetLeft - (track.clientWidth - target.offsetWidth) / 2;
      track.scrollTo({ left, behavior: reducedMotion() ? "instant" : "smooth" });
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
      if (canLoop) parkSlides(idx, queuedDirection === null);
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
      scrollToSlide(slides.indexOf(ordered[nextPos]));
    }

    let autoTimer = 0;
    let isPaused = false;

    function startAutoAdvance() {
      clearInterval(autoTimer);
      if (reducedMotion() || isPaused || document.hidden) return;
      autoTimer = setInterval(() => {
        if (!isPaused && !document.hidden) step(1);
      }, 6000);
    }

    prevBtn?.addEventListener("click", () => {
      startAutoAdvance();
      step(-1);
    });
    nextBtn?.addEventListener("click", () => {
      startAutoAdvance();
      step(1);
    });

    markers.forEach((btn, i) => {
      btn.addEventListener("click", () => {
        startAutoAdvance();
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

    track.addEventListener(
      "scroll",
      () => {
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
      },
      { passive: true }
    );

    if ("onscrollend" in window) {
      track.addEventListener("scrollend", onSettle);
    }

    if (canLoop) {
      track.style.setProperty("--current", "0");
      parkSlides(0, true);
    }
    setActiveMarker(0);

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
}
