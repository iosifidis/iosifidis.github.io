// Feature-detect native Popover API; load polyfill only when missing.
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
}

export function initNav() {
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
      if (!isWide || e.pointerType === "touch" || !window.matchMedia("(hover: hover)").matches) return;
      if (!list.matches(":popover-open, .\\:popover-open") && typeof list.showPopover === "function") {
        hoverPreview = true;
        try {
          list.showPopover({ source: trigger });
        } catch (_) {
          list.showPopover();
        }
      }
    });

    li.addEventListener("pointerleave", () => {
      if (!isWide || !hoverPreview) return;
      hoverPreview = false;
      if (list.matches(":popover-open, .\\:popover-open") && typeof list.hidePopover === "function") {
        try {
          list.hidePopover();
        } catch (_) {}
      }
    });

    li.addEventListener("focusout", (e) => {
      if (!isWide) return;
      if (e.relatedTarget && !li.contains(e.relatedTarget)) {
        hoverPreview = false;
        if (list.matches(":popover-open, .\\:popover-open") && typeof list.hidePopover === "function") {
          try {
            list.hidePopover();
          } catch (_) {}
        }
      }
    });
  });
}
