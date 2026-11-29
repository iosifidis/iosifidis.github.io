const STORAGE_KEY = "iblog_ga_consent";

function loadGA4(gaId) {
  if (!gaId || document.querySelector(`script[data-ga-id="${gaId}"]`)) return;
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;
  gtag("consent", "default", { analytics_storage: "granted" });
  gtag("js", new Date());
  gtag("config", gaId);

  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
  s.dataset.gaId = gaId;
  document.head.appendChild(s);
}

export function initConsent() {
  const banner = document.getElementById("consent-banner");
  if (!banner) return;

  const gaId = banner.dataset.gaId || "";
  if (!gaId) return;

  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === "granted") {
    loadGA4(gaId);
    return;
  }
  if (saved === "denied") {
    return;
  }

  banner.hidden = false;

  banner.querySelector("[data-consent='accept']")?.addEventListener("click", () => {
    localStorage.setItem(STORAGE_KEY, "granted");
    banner.hidden = true;
    loadGA4(gaId);
  });

  banner.querySelector("[data-consent='reject']")?.addEventListener("click", () => {
    localStorage.setItem(STORAGE_KEY, "denied");
    banner.hidden = true;
  });
}
