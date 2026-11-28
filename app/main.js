// Router for Statistik Indonesia: hash routes, one view per section.
import { viewHome, afterHome, viewPopulation, afterPopulation, viewEconomy, afterEconomy, viewLabour, afterLabour, viewPrices, afterPrices, viewTrade, afterTrade, viewHealth, afterHealth, viewEducation, viewEnergy, viewCompare, afterCompare, viewExplorer, afterExplorer, viewSources, viewNotFound } from "./views.js";

const NAV = [
  ["#/", "Home"], ["#/population", "Population"], ["#/economy", "Economy"], ["#/labour", "Labour"],
  ["#/prices", "Prices"], ["#/trade", "Trade"], ["#/health", "Health"], ["#/education", "Education"],
  ["#/energy", "Energy"], ["#/compare", "ASEAN"], ["#/explorer", "Explorer"], ["#/sources", "Sources"],
];

const ROUTES = {
  "/": [viewHome, afterHome],
  "/population": [viewPopulation, afterPopulation],
  "/economy": [viewEconomy, afterEconomy],
  "/labour": [viewLabour, afterLabour],
  "/prices": [viewPrices, afterPrices],
  "/trade": [viewTrade, afterTrade],
  "/health": [viewHealth, afterHealth],
  "/education": [viewEducation, null],
  "/energy": [viewEnergy, null],
  "/compare": [viewCompare, afterCompare],
  "/explorer": [viewExplorer, afterExplorer],
  "/sources": [viewSources, null],
};

const navEl = document.getElementById("nav");
navEl.innerHTML = NAV.map(([href, label]) => `<li><a href="${href}" data-route="${href}">${label}</a></li>`).join("");

function route() {
  const path = location.hash.replace(/^#/, "") || "/";
  const [view, after] = ROUTES[path] || [viewNotFound, null];
  document.getElementById("app").innerHTML = view();
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("active", a.dataset.route === "#" + path));
  if (after) after();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
