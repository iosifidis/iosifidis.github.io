import { initNav } from "./nav.js";
import { initSearch } from "./search.js";
import { initHero, initFooterLucky } from "./home.js";
import { initCarousel } from "./carousel.js";
import { initViews } from "./views.js";
import { initConsent } from "./consent.js";
import { initCodeCopy } from "./code-copy.js";

initNav();
initSearch();
const usedHeroUrls = initHero();
initCarousel(usedHeroUrls);
initFooterLucky();
initViews();
initConsent();
initCodeCopy();
