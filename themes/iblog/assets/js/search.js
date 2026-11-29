function normalizeGreek(str) {
  return (str || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

export function initSearch() {
  const searchDialog = document.getElementById("search-dialog");
  const openSearchBtn = document.getElementById("open-search-btn");
  const closeSearchBtn = document.getElementById("close-search-btn");
  const searchInput = document.getElementById("search-input");
  const searchResultsWrap = document.getElementById("search-results-wrap");
  const searchResultsHeading = document.getElementById("search-results-heading");
  const searchResults = document.getElementById("search-results");
  const searchMoreWrap = document.getElementById("search-more-wrap");
  const searchMoreBtn = document.getElementById("search-more-btn");

  if (!searchDialog || !openSearchBtn || !searchInput || !searchResults || !searchResultsWrap) return;

  const searchIndexUrl = searchDialog.dataset.searchIndex || "/index.json";
  let searchIndex = null;
  let searchIndexPromise = null;
  let currentMatches = [];
  let visibleCount = 20;
  let debounceTimer = 0;

  function loadSearchIndex() {
    if (searchIndex) return Promise.resolve(searchIndex);
    if (!searchIndexPromise) {
      searchIndexPromise = fetch(searchIndexUrl)
        .then((res) => (res.ok ? res.json() : []))
        .then((data) => {
          searchIndex = Array.isArray(data)
            ? data.map((item) => ({
                ...item,
                _title: normalizeGreek(item.title),
                _summary: normalizeGreek(item.summary),
                _cats: normalizeGreek(Array.isArray(item.categories) ? item.categories.join(" ") : ""),
              }))
            : [];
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
    const q = normalizeGreek(searchInput.value.trim());
    if (!q) {
      searchResultsWrap.hidden = true;
      searchResults.innerHTML = "";
      if (searchMoreWrap) searchMoreWrap.hidden = true;
      return;
    }
    const index = await loadSearchIndex();
    searchResultsWrap.hidden = false;
    visibleCount = 20;

    const terms = q.split(/\s+/).filter(Boolean);
    const scored = [];
    for (const item of index) {
      let score = 0;
      let allMatch = true;
      for (const term of terms) {
        const inTitle = item._title.includes(term);
        const inCats = item._cats.includes(term);
        const inSummary = item._summary.includes(term);
        if (!inTitle && !inCats && !inSummary) {
          allMatch = false;
          break;
        }
        if (inTitle) score += 3;
        if (inCats) score += 2;
        if (inSummary) score += 1;
      }
      if (allMatch) scored.push({ item, score });
    }
    scored.sort((a, b) => b.score - a.score);
    currentMatches = scored.map((s) => s.item);
    renderSearchResults();
  }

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
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(runSearch, 150);
  });

  searchInput.addEventListener("keydown", async (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      clearTimeout(debounceTimer);
      await runSearch();
      searchResults.querySelector("a")?.focus();
    }
  });

  searchMoreBtn?.addEventListener("click", () => {
    visibleCount += 20;
    renderSearchResults();
  });
}
