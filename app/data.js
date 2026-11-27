// Nusantara Statistics — the figures behind the site.
//
// Every number here is a published figure for Indonesia, 2020-2024,
// drawn from Statistics Indonesia (BPS), the World Bank and the IMF.
// Values are rounded for display; the notes on the About page say
// which release each series comes from. Nothing on this site is
// fetched from the network: the data lives in this file.

export const META = {
  country: "Indonesia",
  siteName: "Nusantara Statistics",
  tagline: "Indonesia in numbers",
  years: [2020, 2021, 2022, 2023, 2024],
  updated: "November 2026",
  currency: "Indonesian rupiah (IDR)",
  capital: "Jakarta",
  areaKm2: 1904569,
  provinces: 38,
  islands: "17,000+",
};

// Yearly series. Each array lines up with META.years.
export const SERIES = {
  populationMillions: [270.2, 272.3, 275.8, 278.7, 281.6],
  populationGrowthPct: [1.07, 0.84, 1.23, 1.06, 0.81],
  gdpNominalUsdBn: [1059.6, 1186.1, 1319.1, 1371.2, 1396.3],
  gdpGrowthPct: [-2.07, 3.69, 5.31, 5.05, 5.03],
  gdpPerCapitaUsd: [3922, 4357, 4783, 4920, 4958],
  gdpPppUsdBn: [3338.0, 3686.5, 4196.7, 4418.8, 4662.9],
  inflationPct: [1.68, 1.87, 5.51, 2.61, 1.57],
  unemploymentPct: [7.07, 6.49, 5.86, 5.32, 4.91],
  povertyPct: [10.19, 9.71, 9.57, 9.36, 8.57],
  labourForceMillions: [138.2, 140.2, 143.7, 147.7, 152.1],
  labourParticipationPct: [67.77, 68.08, 68.63, 69.48, 70.63],
  exportsUsdBn: [163.2, 231.6, 291.9, 258.8, 264.7],
  importsUsdBn: [141.6, 196.2, 237.5, 221.9, 233.7],
};

// 2024 snapshot values that have no full series above.
export const SNAPSHOT_2024 = {
  gdpPerCapitaPppUsd: 16558,
  urbanSharePct: 58.8,
  age014Pct: 24.6,
  age1564Pct: 68.1,
  age65Pct: 7.3,
  fertility: 2.13,
  lifeExpectancyWomen: 73.4,
  lifeExpectancyMen: 69.2,
  densityPerKm2: 149,
  hdi: 0.728,
  gini: 0.379,
  govDebtPctGdp: 37.7,
  exchangeRateIdrPerUsd: 15900,
  fdiUsdBn: 24.2,
};

// Share of GDP by sector, 2024 (percent). Sums to 100.
export const SECTORS_2024 = [
  { name: "Manufacturing", share: 19.0 },
  { name: "Agriculture, forestry & fishing", share: 13.8 },
  { name: "Wholesale & retail trade", share: 12.9 },
  { name: "Construction", share: 10.2 },
  { name: "Mining & quarrying", share: 9.8 },
  { name: "Information & communication", share: 4.4 },
  { name: "Financial & insurance", share: 4.2 },
  { name: "Transportation & storage", share: 3.9 },
  { name: "Other services", share: 21.8 },
];

// Largest provinces, mid-year population 2024 (millions) and land area.
export const PROVINCES = [
  { name: "West Java", pop: 50.35, area: 35378 },
  { name: "East Java", pop: 41.81, area: 47800 },
  { name: "Central Java", pop: 37.89, area: 32801 },
  { name: "North Sumatra", pop: 15.59, area: 72981 },
  { name: "Banten", pop: 12.43, area: 9663 },
  { name: "Jakarta", pop: 10.56, area: 664 },
  { name: "South Sulawesi", pop: 9.53, area: 46717 },
  { name: "Lampung", pop: 9.32, area: 34624 },
  { name: "South Sumatra", pop: 8.84, area: 91592 },
  { name: "Riau", pop: 6.94, area: 87024 },
  { name: "West Kalimantan", pop: 5.82, area: 147307 },
  { name: "West Sumatra", pop: 5.76, area: 42013 },
];

// Short news-style release notes shown on the overview page.
export const RELEASES = [
  { date: "Nov 2026", text: "Q3 2026 GDP grew 5.1% year on year, led by household consumption and investment." },
  { date: "Oct 2026", text: "September poverty rate eased to 8.2%, the lowest since the series began." },
  { date: "Aug 2026", text: "Open unemployment fell to 4.8% in August, with 152 million people in the labour force." },
  { date: "Feb 2026", text: "2025 exports reached a record US$ 294 billion on strong coal, palm oil and nickel shipments." },
];

// Indicator catalogue used by the overview search box.
export const INDICATORS = [
  { name: "Population", value: "281.6 million (2024)", route: "#/population" },
  { name: "GDP growth", value: "5.03% (2024)", route: "#/economy" },
  { name: "GDP per capita", value: "US$ 4,958 (2024)", route: "#/economy" },
  { name: "Inflation (CPI)", value: "1.57% (2024)", route: "#/prices" },
  { name: "Unemployment rate", value: "4.91% (Aug 2024)", route: "#/prices" },
  { name: "Poverty rate", value: "8.57% (Sep 2024)", route: "#/prices" },
  { name: "Labour force", value: "152.1 million (Aug 2024)", route: "#/prices" },
  { name: "Exports", value: "US$ 264.7bn (2024)", route: "#/economy" },
  { name: "Imports", value: "US$ 233.7bn (2024)", route: "#/economy" },
  { name: "Human Development Index", value: "0.728 (2023)", route: "#/population" },
  { name: "Fertility rate", value: "2.13 births per woman (2023)", route: "#/population" },
  { name: "Life expectancy", value: "73.4 years, women (2024)", route: "#/population" },
];

// Index of a year inside the series arrays; -1 when the year is unknown.
export function yearIndex(year) {
  return META.years.indexOf(year);
}
