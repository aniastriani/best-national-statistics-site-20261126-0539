// Entry point for the Nusantara Statistics site shell.
//
// The page is a single shell (index.html) whose content lives in
// #view. This module wires the navigation, reads the hash route on
// load and on every change, asks views.js for the matching page,
// and re-renders when the year picker changes. No framework, no
// network: the routes are plain hash fragments a browser can open
// from a file server or a static host.

import { renderOverview, renderPopulation, renderEconomy, renderPrices, renderRegions, renderAbout, setYear } from "./views.js";

const ROUTES = {
  "/": renderOverview,
  "/population": renderPopulation,
  "/economy": renderEconomy,
  "/prices": renderPrices,
  "/regions": renderRegions,
  "/about": renderAbout,
};

function currentRoute() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(1) || "/";
  return ROUTES[path] ? path : "/";
}

function render() {
  const path = currentRoute();
  const root = document.getElementById("view");
  ROUTES[path](root);
  document.querySelectorAll("nav a").forEach((link) => {
    const href = link.getAttribute("href") || "";
    link.classList.toggle("active", href === "#" + path);
  });
  document.getElementById("year-note").textContent =
    path === "/" || path === "/economy"
      ? "Figures follow the year you pick."
      : "Latest year: 2024.";
  window.scrollTo(0, 0);
}

// The year picker lives inside the rendered page, so clicks on it
// are caught here by delegation and re-render the current view.
document.addEventListener("click", (event) => {
  const button = event.target.closest(".year-btn");
  if (!button) return;
  setYear(Number(button.dataset.year));
  render();
});

window.addEventListener("hashchange", render);
render();
