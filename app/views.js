// Page views for Nusantara Statistics.
//
// The site is one HTML shell with hash routes (#/, #/population,
// #/economy, #/prices, #/regions, #/about). Each view below returns
// its HTML and paints its charts after the markup lands in the page.
// A year picker on the overview and economy pages re-renders the
// key figures for the chosen year; the regions table sorts by
// clicking a column header; the overview search filters the
// indicator catalogue. Every control on the page does something.

import { META, SERIES, SNAPSHOT_2024, SECTORS_2024, PROVINCES, RELEASES, INDICATORS, yearIndex } from "./data.js";
import { barChart, lineChart, donutChart, groupedBarChart } from "./charts.js";

export let selectedYear = 2024;

export function setYear(year) {
  if (META.years.includes(year)) selectedYear = year;
}

function fmtMillions(value) {
  return value.toFixed(1) + "m";
}

function fmtUsdBn(value) {
  return "$" + value.toFixed(1) + "bn";
}

function kpi(label, value, note) {
  return (
    '<div class="kpi"><div class="kpi-label">' + label + "</div>" +
    '<div class="kpi-value">' + value + "</div>" +
    '<div class="kpi-note">' + note + "</div></div>"
  );
}

function yearPicker() {
  const buttons = META.years.map((year) =>
    '<button class="year-btn' + (year === selectedYear ? " active" : "") +
    '" data-year="' + year + '">' + year + "</button>",
  ).join("");
  return '<div class="year-picker" role="group" aria-label="Choose a year">' +
    '<span class="year-picker-label">Year:</span>' + buttons + "</div>";
}

function chartCard(id, title, subtitle) {
  return '<section class="card chart-card"><h2>' + title + "</h2>" +
    '<p class="card-sub">' + subtitle + "</p>" +
    '<canvas id="' + id + '" class="chart" width="640" height="260"></canvas></section>';
}

// ---- Overview -------------------------------------------------------

export function renderOverview(root) {
  const i = yearIndex(selectedYear);
  const cards =
    kpi("Population", fmtMillions(SERIES.populationMillions[i]), "mid-year estimate, BPS") +
    kpi("GDP (nominal)", fmtUsdBn(SERIES.gdpNominalUsdBn[i]), "current US dollars") +
    kpi("GDP growth", SERIES.gdpGrowthPct[i].toFixed(2) + "%", "real, year on year") +
    kpi("Inflation", SERIES.inflationPct[i].toFixed(2) + "%", "CPI, December year on year");
  const facts =
    "<li><strong>Capital:</strong> Jakarta — the new capital Nusantara is under construction in East Kalimantan.</li>" +
    "<li><strong>Currency:</strong> Indonesian rupiah (IDR), about Rp " + SNAPSHOT_2024.exchangeRateIdrPerUsd.toLocaleString("en-US") + " per US dollar in December 2024.</li>" +
    "<li><strong>Land area:</strong> 1,904,569 km² across 38 provinces and more than 17,000 islands.</li>" +
    "<li><strong>People:</strong> 281.6 million in 2024 — the world's fourth-largest population; 58.8% live in towns and cities.</li>" +
    "<li><strong>Human Development Index:</strong> 0.728 (2023, UNDP) — high human development.</li>";
  const releases = RELEASES.map((r) =>
    '<li><span class="release-date">' + r.date + "</span> " + r.text + "</li>",
  ).join("");
  const topProvinces = [...PROVINCES].slice(0, 5).map((p) =>
    "<tr><td>" + p.name + "</td><td class=\"num\">" + p.pop.toFixed(2) + "</td>" +
    "<td class=\"num\">" + Math.round((p.pop / SERIES.populationMillions[4]) * 1000) / 10 + "%</td></tr>",
  ).join("");
  root.innerHTML =
    '<section class="hero"><h1>Indonesia in numbers</h1>' +
    "<p>Population, economy, prices and work — the headline figures for the world's largest archipelago, " +
    "from Statistics Indonesia (BPS), the World Bank and the IMF. Pick a year and the whole page follows it.</p></section>" +
    yearPicker() +
    '<div class="kpi-grid">' + cards + "</div>" +
    '<div class="grid-2">' +
    chartCard("chart-growth", "GDP growth, 2020–2024", "Real GDP, percent change on the previous year. The 2020 contraction was the pandemic year.") +
    chartCard("chart-pop", "Population, 2020–2024", "Mid-year population in millions. Growth has slowed to about 0.8% a year.") +
    "</div>" +
    '<div class="grid-2">' +
    '<section class="card"><h2>Find an indicator</h2>' +
    '<p class="card-sub">Type to filter the catalogue, then follow a result to its page.</p>' +
    '<input id="indicator-search" type="search" placeholder="Try “inflation” or “exports”…" aria-label="Search indicators">' +
    '<ul id="indicator-list" class="indicator-list">' +
    INDICATORS.map((item) =>
      '<li><a href="' + item.route + '">' + item.name + "</a><span>" + item.value + "</span></li>",
    ).join("") +
    "</ul></section>" +
    '<section class="card"><h2>At a glance</h2><ul class="fact-list">' + facts + "</ul></section>" +
    "</div>" +
    '<div class="grid-2">' +
    '<section class="card"><h2>Latest releases</h2><ul class="release-list">' + releases + "</ul></section>" +
    '<section class="card"><h2>Largest provinces, 2024</h2>' +
    '<table class="data-table"><thead><tr><th>Province</th><th class="num">Population (m)</th><th class="num">Share</th></tr></thead>' +
    "<tbody>" + topProvinces + '</tbody></table><p class="card-sub"><a href="#/regions">See all 12 largest provinces →</a></p></section>' +
    "</div>";
  lineChart(document.getElementById("chart-growth"), META.years, SERIES.gdpGrowthPct, {
    format: (v) => v.toFixed(1) + "%",
  });
  barChart(document.getElementById("chart-pop"), META.years, SERIES.populationMillions, {
    format: (v) => v.toFixed(0) + "m",
  });
  const search = document.getElementById("indicator-search");
  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();
    document.querySelectorAll("#indicator-list li").forEach((li) => {
      li.style.display = li.textContent.toLowerCase().includes(query) ? "" : "none";
    });
  });
}

// ---- Population -----------------------------------------------------

export function renderPopulation(root) {
  const ageItems = [
    { name: "Aged 0–14", share: SNAPSHOT_2024.age014Pct },
    { name: "Aged 15–64", share: SNAPSHOT_2024.age1564Pct },
    { name: "Aged 65+", share: SNAPSHOT_2024.age65Pct },
  ];
  root.innerHTML =
    "<h1>Population</h1>" +
    '<p class="page-intro">281.6 million people at mid-2024, growing about 0.8% a year. ' +
    "Java holds more than half of them on less than 7% of the land.</p>" +
    '<div class="kpi-grid">' +
    kpi("Population, 2024", "281.6m", "BPS mid-year estimate") +
    kpi("Growth, 2024", "0.81%", "down from 1.07% in 2020") +
    kpi("Density", "149 / km²", "national average") +
    kpi("Urban share", "58.8%", "living in towns and cities") +
    "</div>" +
    '<div class="grid-2">' +
    chartCard("chart-pop-trend", "Population, 2020–2024", "Millions of people at mid-year.") +
    '<section class="card chart-card"><h2>Age structure, 2024</h2>' +
    '<p class="card-sub">Share of the population by broad age group.</p>' +
    '<canvas id="chart-age" class="chart" width="640" height="240"></canvas></section>' +
    "</div>" +
    '<section class="card"><h2>How people live</h2><ul class="fact-list">' +
    "<li><strong>Fertility:</strong> 2.13 children per woman (2023) — near replacement level.</li>" +
    "<li><strong>Life expectancy:</strong> 73.4 years for women and 69.2 for men (2024).</li>" +
    "<li><strong>Median age:</strong> about 30 years — a young country, still in its demographic dividend.</li>" +
    "<li><strong>Human Development Index:</strong> 0.728 (2023), up from 0.719 in 2020.</li>" +
    "</ul></section>";
  barChart(document.getElementById("chart-pop-trend"), META.years, SERIES.populationMillions, {
    format: (v) => v.toFixed(0) + "m",
  });
  donutChart(document.getElementById("chart-age"), ageItems);
}

// ---- Economy --------------------------------------------------------

export function renderEconomy(root) {
  const i = yearIndex(selectedYear);
  const tradeBalance = SERIES.exportsUsdBn[i] - SERIES.importsUsdBn[i];
  root.innerHTML =
    "<h1>Economy</h1>" +
    '<p class="page-intro">Southeast Asia’s largest economy: US$ 1.40 trillion of GDP in 2024, ' +
    "growing just over 5% a year, driven by household spending, manufacturing and commodity exports.</p>" +
    yearPicker() +
    '<div class="kpi-grid">' +
    kpi("GDP, " + selectedYear, fmtUsdBn(SERIES.gdpNominalUsdBn[i]), "nominal, current US dollars") +
    kpi("GDP per capita", "$" + SERIES.gdpPerCapitaUsd[i].toLocaleString("en-US"), "nominal, " + selectedYear) +
    kpi("Trade balance", (tradeBalance >= 0 ? "+$" : "−$") + Math.abs(tradeBalance).toFixed(1) + "bn", "exports minus imports, " + selectedYear) +
    kpi("Government debt", SNAPSHOT_2024.govDebtPctGdp.toFixed(1) + "% of GDP", "2024, general government") +
    "</div>" +
    '<div class="grid-2">' +
    chartCard("chart-gdp", "GDP, 2020–2024", "Nominal GDP in billions of US dollars.") +
    '<section class="card chart-card"><h2>What makes the GDP, 2024</h2>' +
    '<p class="card-sub">Share of GDP by sector. Manufacturing is the largest single sector.</p>' +
    '<canvas id="chart-sectors" class="chart" width="640" height="240"></canvas></section>' +
    "</div>" +
    chartCard("chart-trade", "Exports vs imports, 2020–2024", "Goods trade in billions of US dollars. Indonesia has run a surplus every year since 2020.");
  barChart(document.getElementById("chart-gdp"), META.years, SERIES.gdpNominalUsdBn, {
    format: (v) => "$" + Math.round(v).toLocaleString("en-US") + "bn",
  });
  donutChart(document.getElementById("chart-sectors"), SECTORS_2024);
  groupedBarChart(
    document.getElementById("chart-trade"), META.years,
    SERIES.exportsUsdBn, SERIES.importsUsdBn,
    { labelA: "Exports", labelB: "Imports" },
  );
}

// ---- Prices & labour --------------------------------------------------

export function renderPrices(root) {
  root.innerHTML =
    "<h1>Prices &amp; work</h1>" +
    '<p class="page-intro">Inflation cooled to 1.57% in 2024 while unemployment fell to 4.91% — ' +
    "the lowest since before the pandemic — and poverty eased to 8.57%.</p>" +
    '<div class="kpi-grid">' +
    kpi("Inflation, 2024", "1.57%", "CPI, December year on year") +
    kpi("Unemployment", "4.91%", "August 2024, open unemployment") +
    kpi("Poverty rate", "8.57%", "September 2024, national line") +
    kpi("Labour force", "152.1m", "August 2024") +
    "</div>" +
    '<div class="grid-2">' +
    chartCard("chart-inflation", "Inflation, 2020–2024", "Consumer prices, percent change in December on a year earlier. The 2022 spike followed the fuel-subsidy cut.") +
    chartCard("chart-unemp", "Unemployment, 2020–2024", "Open unemployment rate in August, percent of the labour force.") +
    "</div>" +
    '<div class="grid-2">' +
    chartCard("chart-poverty", "Poverty rate, 2020–2024", "Share of the population below the national poverty line, September.") +
    '<section class="card"><h2>Work in 2024</h2><ul class="fact-list">' +
    "<li><strong>Participation:</strong> 70.63% of people aged 15+ were in the labour force in August 2024.</li>" +
    "<li><strong>Youth unemployment:</strong> about 13% of 15–24 year olds in the labour force were looking for work.</li>" +
    "<li><strong>Informal work:</strong> roughly 6 in 10 workers are in informal jobs — the long-run challenge.</li>" +
    "<li><strong>Inequality:</strong> Gini coefficient 0.379 (September 2024).</li>" +
    "</ul></section>" +
    "</div>";
  lineChart(document.getElementById("chart-inflation"), META.years, SERIES.inflationPct, {
    format: (v) => v.toFixed(2) + "%",
  });
  lineChart(document.getElementById("chart-unemp"), META.years, SERIES.unemploymentPct, {
    format: (v) => v.toFixed(2) + "%",
  });
  lineChart(document.getElementById("chart-poverty"), META.years, SERIES.povertyPct, {
    format: (v) => v.toFixed(2) + "%",
  });
}

// ---- Regions ----------------------------------------------------------

let regionSort = { key: "pop", direction: -1 };

function regionRows() {
  const rows = [...PROVINCES].map((p) => ({
    name: p.name,
    pop: p.pop,
    density: Math.round((p.pop * 1000000) / p.area),
    share: (p.pop / SERIES.populationMillions[4]) * 100,
  }));
  const key = regionSort.key;
  rows.sort((a, b) => {
    const diff = key === "name" ? a.name.localeCompare(b.name) : a[key] - b[key];
    return diff * regionSort.direction;
  });
  return rows;
}

export function renderRegions(root) {
  root.innerHTML =
    "<h1>Provinces</h1>" +
    '<p class="page-intro">The 12 largest of Indonesia’s 38 provinces hold about 177 million people — ' +
    "nearly two-thirds of the country. Click a column header to sort; type to filter by name.</p>" +
    '<input id="region-search" type="search" placeholder="Filter provinces by name…" aria-label="Filter provinces">' +
    '<div class="table-wrap"><table class="data-table" id="region-table"><thead><tr>' +
    '<th><button class="sort-btn" data-sort="name">Province</button></th>' +
    '<th class="num"><button class="sort-btn" data-sort="pop">Population (m)</button></th>' +
    '<th class="num"><button class="sort-btn" data-sort="share">Share</button></th>' +
    '<th class="num"><button class="sort-btn" data-sort="density">Density / km²</button></th>' +
    "</tr></thead><tbody></tbody></table></div>" +
    '<p class="card-sub">Population at mid-2024 (BPS). Density is people per square kilometre of land. ' +
    "Jakarta, at about 15,900 people per km², is one of the densest places on Earth.</p>" +
    chartCard("chart-top-prov", "Largest provinces, 2024", "Population in millions. West Java alone has more people than most countries.");
  const paint = () => {
    const query = (document.getElementById("region-search").value || "").trim().toLowerCase();
    const body = document.querySelector("#region-table tbody");
    body.innerHTML = regionRows()
      .filter((r) => r.name.toLowerCase().includes(query))
      .map((r) =>
        "<tr><td>" + r.name + "</td><td class=\"num\">" + r.pop.toFixed(2) + "</td>" +
        "<td class=\"num\">" + r.share.toFixed(1) + "%</td>" +
        '<td class="num">' + r.density.toLocaleString("en-US") + "</td></tr>",
      ).join("");
  };
  paint();
  document.getElementById("region-search").addEventListener("input", paint);
  document.querySelectorAll("#region-table .sort-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.sort;
      if (regionSort.key === key) regionSort.direction *= -1;
      else regionSort = { key, direction: key === "name" ? 1 : -1 };
      paint();
    });
  });
  const shortNames = ["W. Java", "E. Java", "C. Java", "N. Sumatra", "Banten", "Jakarta", "S. Sulawesi", "Lampung"];
  barChart(document.getElementById("chart-top-prov"), shortNames, PROVINCES.slice(0, 8).map((p) => p.pop), {
    format: (v) => v.toFixed(0) + "m",
  });
}

// ---- About ------------------------------------------------------------

export function renderAbout(root) {
  root.innerHTML =
    "<h1>About this site</h1>" +
    '<p class="page-intro">Nusantara Statistics is an independent demo site that gathers ' +
    "Indonesia’s headline statistics in one place. It is not affiliated with Statistics Indonesia (BPS), " +
    "the World Bank or the IMF, and it is not an official publication.</p>" +
    '<section class="card"><h2>Sources</h2><ul class="fact-list">' +
    "<li><strong>Statistics Indonesia (BPS)</strong> — population, GDP growth, inflation, unemployment, poverty, labour force and provincial figures.</li>" +
    "<li><strong>World Bank, World Development Indicators</strong> — population, GDP in current US dollars, life expectancy, urban share, age structure.</li>" +
    "<li><strong>IMF World Economic Outlook</strong> — GDP in purchasing-power terms, government debt.</li>" +
    "<li><strong>UNDP Human Development Report</strong> — Human Development Index 0.728 (2023).</li>" +
    "</ul></section>" +
    '<section class="card"><h2>Methods &amp; notes</h2><ul class="fact-list">' +
    "<li>Population figures are BPS mid-year estimates; the 2020 figure is the census count.</li>" +
    "<li>Inflation is the December year-on-year change in the consumer price index.</li>" +
    "<li>Unemployment and labour-force figures are the August Sakernas survey; poverty is the September Susenas round.</li>" +
    "<li>Figures are rounded for display, so shares and totals may differ by 0.1 point.</li>" +
    "<li>The whole site works offline: every figure, chart and style lives in its own files and nothing is fetched from the network.</li>" +
    "</ul></section>" +
    '<section class="card"><h2>Contact</h2><p class="card-sub">Corrections and suggestions: open an issue on the project repository. ' +
    "Data updated November 2026.</p></section>";
}
