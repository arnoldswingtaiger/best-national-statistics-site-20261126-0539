// DataNusa's front door: the hash router and the controls that make the
// site interactive. Routes are plain hashes (#/, #/population, #/economy,
// #/employment, #/society, #/about) so every page is a link and the back
// button works. The year selector, the chart-style and currency toggles and
// the province table's search and sorting all live here, next to the router,
// because they all re-render or filter what the current page shows.

import { YEARS, PROVINCES, HEADLINES } from "./data.js";
import { homePage, populationPage, economyPage, employmentPage, societyPage, aboutPage } from "./pages.js";

const view = document.getElementById("view");
const yearBar = document.getElementById("year-bar");

const state = {
  year: 2024,
  chartType: "line",
  gdpUnit: "usd",
};

const ROUTES = {
  "/": homePage,
  "/population": populationPage,
  "/economy": economyPage,
  "/employment": employmentPage,
  "/society": societyPage,
  "/about": aboutPage,
};

const TITLES = {
  "/": "DataNusa — Indonesia in numbers",
  "/population": "Population · DataNusa",
  "/economy": "Economy · DataNusa",
  "/employment": "Employment · DataNusa",
  "/society": "Society · DataNusa",
  "/about": "About & sources · DataNusa",
};

// The year selector sits above the page on every data page. Picking a year
// highlights that year's point or bar in every chart and prints its value
// under each chart.
function renderYearBar(route) {
  if (route === "/about") {
    yearBar.hidden = true;
    return;
  }
  yearBar.hidden = false;
  yearBar.innerHTML =
    `<span class="year-label">Year in focus:</span>` +
    YEARS.map((y) => `<button type="button" data-year="${y}"${y === state.year ? ` class="on" aria-pressed="true"` : ""}>${y}</button>`).join("");
}

function route() {
  const hash = window.location.hash || "#/";
  const path = hash.slice(1) || "/";
  const render = ROUTES[path] || homePage;
  const cleanPath = ROUTES[path] ? path : "/";
  document.title = TITLES[cleanPath];
  document.querySelectorAll("header nav a").forEach((a) => {
    a.classList.toggle("current", a.getAttribute("href") === `#${cleanPath}`);
  });
  renderYearBar(cleanPath);
  view.innerHTML = render(state);
  wirePage(cleanPath);
  window.scrollTo(0, 0);
}

yearBar.addEventListener("click", (event) => {
  const button = event.target.closest("[data-year]");
  if (!button) return;
  state.year = Number(button.dataset.year);
  route();
});

// Controls declared inside a page's HTML: the growth-chart style toggle,
// the GDP currency toggle, the province search box and the sortable table
// headings. All of them are wired fresh on every render.
function wirePage(path) {
  view.querySelectorAll("[data-chart-type]").forEach((button) => {
    button.addEventListener("click", () => {
      state.chartType = button.dataset.chartType;
      route();
    });
  });
  view.querySelectorAll("[data-gdp-unit]").forEach((button) => {
    button.addEventListener("click", () => {
      state.gdpUnit = button.dataset.gdpUnit;
      route();
    });
  });
  if (path === "/population") wireProvinceTable();
}

let sortKey = "population";
let sortDir = -1;

function wireProvinceTable() {
  const input = document.getElementById("province-search");
  const table = document.getElementById("province-table");
  const body = table.querySelector("tbody");
  const head = HEADLINES.population.value;

  const rows = PROVINCES.map((p) => ({
    name: p.name,
    population: p.population,
    share: (p.population / head) * 100,
  }));

  function paint() {
    const query = input.value.trim().toLowerCase();
    const shown = rows
      .filter((r) => r.name.toLowerCase().includes(query))
      .sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        const cmp = typeof av === "string" ? av.localeCompare(bv) : av - bv;
        return cmp * sortDir;
      });
    body.innerHTML = shown.length
      ? shown
          .map((r) => `<tr><td>${r.name}</td><td>${r.population.toFixed(1)}</td><td>${r.share.toFixed(1)}%</td></tr>`)
          .join("")
      : `<tr><td colspan="3">No province matches “${input.value.trim()}”.</td></tr>`;
    table.querySelectorAll("th button").forEach((b) => {
      b.classList.toggle("sorted", b.dataset.sort === sortKey);
      b.textContent = b.dataset.sort === sortKey
        ? `${b.dataset.sort === "name" ? "Province" : b.dataset.sort === "population" ? "Population (millions)" : "Share of Indonesia"} ${sortDir === 1 ? "↑" : "↓"}`
        : b.dataset.sort === "name" ? "Province" : b.dataset.sort === "population" ? "Population (millions)" : "Share of Indonesia";
    });
  }

  input.addEventListener("input", paint);
  table.querySelectorAll("th button").forEach((button) => {
    button.addEventListener("click", () => {
      const key = button.dataset.sort;
      if (key === sortKey) sortDir *= -1;
      else {
        sortKey = key;
        sortDir = key === "name" ? 1 : -1;
      }
      paint();
    });
  });
  paint();
}

window.addEventListener("hashchange", route);
route();
