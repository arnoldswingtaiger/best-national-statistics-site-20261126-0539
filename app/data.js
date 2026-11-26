// DataNusa's figures. Every number below comes from a public release and is
// shown on the site together with the body that published it and the period
// it covers, so a visitor can check each one at its source.
//
// Headline figures are for 2024 unless a note says otherwise. Two population
// numbers appear on purpose: the BPS mid-2024 estimate (281.6 million) and the
// World Bank series (285.1 million for 2024). They come from different
// estimators and are labelled as such wherever they appear.

export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];

export const HEADLINES = {
  population: { value: 281.6, unit: "million people", source: "BPS, mid-2024 estimate", note: "Mid-year population estimate." },
  gdpUsd: { value: 1396.3, unit: "billion US dollars", source: "IMF, 2024", note: "Nominal GDP." },
  gdpPerCapita: { value: 4958, unit: "US dollars per person", source: "IMF, 2024", note: "Nominal GDP per capita." },
  gdpRupiah: { value: 22139, unit: "trillion rupiah", source: "BPS, 2024", note: "Nominal GDP in rupiah." },
  growth: { value: 5.03, unit: "%", source: "BPS, 2024", note: "Real GDP growth, year on year." },
  inflation: { value: 1.57, unit: "%", source: "BPS, December 2024", note: "Consumer prices, year on year." },
  unemployment: { value: 4.91, unit: "%", source: "BPS, August 2024", note: "Open unemployment rate." },
  poverty: { value: 8.57, unit: "%", source: "BPS, September 2024", note: "24.06 million people below the poverty line." },
  gini: { value: 0.379, unit: "ratio", source: "BPS, September 2024", note: "Gini ratio; 0 is perfect equality." },
  hdi: { value: 0.728, unit: "index", source: "UNDP, 2023/24", note: "Human Development Index." },
  lifeExpectancy: { value: 71.6, unit: "years", source: "World Bank, 2023", note: "Life expectancy at birth." },
  labourForce: { value: 147.1, unit: "million people", source: "BPS, August 2024", note: "People in the labour force." },
  participation: { value: 70.63, unit: "%", source: "BPS, August 2024", note: "Labour-force participation rate." },
  youthUnemployment: { value: 13.1, unit: "%", source: "ILO modelled estimate, 2024", note: "Unemployment among ages 15–24." },
  exports: { value: 264.7, unit: "billion US dollars", source: "BPS, 2024", note: "Exports of goods." },
  imports: { value: 233.7, unit: "billion US dollars", source: "BPS, 2024", note: "Imports of goods." },
  tradeSurplus: { value: 31.0, unit: "billion US dollars", source: "BPS, 2024", note: "Exports minus imports." },
  govDebt: { value: 39.0, unit: "% of GDP", source: "Ministry of Finance, end-2024", note: "Central government debt." },
  exchangeRate: { value: 16100, unit: "rupiah per US dollar", source: "Bank Indonesia, end-2024", note: "Approximate year-end rate." },
};

// Yearly series, 2019-2024 in order. Each series names its publisher so the
// charts can label it.
export const SERIES = {
  growth: {
    label: "Real GDP growth",
    unit: "%",
    source: "BPS",
    values: [5.02, -2.07, 3.7, 5.31, 5.05, 5.03],
  },
  inflation: {
    label: "Inflation, December year on year",
    unit: "%",
    source: "BPS",
    values: [2.72, 1.68, 1.87, 5.51, 2.61, 1.57],
  },
  unemployment: {
    label: "Open unemployment rate, August",
    unit: "%",
    source: "BPS",
    values: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
  },
  poverty: {
    label: "Poverty rate, September",
    unit: "%",
    source: "BPS",
    values: [9.22, 9.78, 9.71, 9.57, 9.36, 8.57],
  },
  gdpNominal: {
    label: "Nominal GDP",
    unit: "billion US dollars",
    source: "IMF",
    values: [1119, 1059, 1187, 1319, 1371, 1396.3],
  },
  population: {
    label: "Population",
    unit: "million people",
    source: "World Bank",
    values: [270.6, 273.5, 276.4, 279.1, 282.1, 285.1],
  },
};

// The ten largest provinces by mid-2024 population (BPS). The share column is
// computed on the site from the 281.6 million national estimate.
export const PROVINCES = [
  { name: "West Java", population: 49.9 },
  { name: "East Java", population: 41.8 },
  { name: "Central Java", population: 38.1 },
  { name: "North Sumatra", population: 15.6 },
  { name: "Banten", population: 12.4 },
  { name: "Jakarta", population: 10.7 },
  { name: "Lampung", population: 9.5 },
  { name: "South Sulawesi", population: 9.5 },
  { name: "South Sumatra", population: 9.0 },
  { name: "Riau", population: 7.1 },
];

// Shares of nominal GDP by sector, 2024 (BPS, approximate). "All other
// sectors" groups the rest so the shares add to 100.
export const SECTORS = [
  { name: "Manufacturing", share: 19.0 },
  { name: "Wholesale and retail trade", share: 13.0 },
  { name: "Agriculture, forestry and fishing", share: 12.5 },
  { name: "Construction", share: 9.9 },
  { name: "Mining and quarrying", share: 9.3 },
  { name: "Information and communication", share: 4.4 },
  { name: "Transportation and storage", share: 4.3 },
  { name: "Financial and insurance", share: 4.2 },
  { name: "All other sectors", share: 23.4 },
];

// The newest figures, as a visitor would meet them in a release calendar.
// Each item states its reference period, not a publication date we do not hold.
export const LATEST_RELEASES = [
  { figure: "GDP grew 5.03% in 2024", source: "BPS — national accounts, 2024" },
  { figure: "Inflation eased to 1.57% in December 2024", source: "BPS — consumer prices, December 2024" },
  { figure: "Unemployment fell to 4.91% in August 2024", source: "BPS — labour force survey, August 2024" },
  { figure: "Poverty fell to 8.57% in September 2024", source: "BPS — poverty statistics, September 2024" },
  { figure: "Exports reached $264.7 billion in 2024", source: "BPS — foreign trade, 2024" },
  { figure: "Population estimated at 281.6 million mid-2024", source: "BPS — population estimate, mid-2024" },
];

// The rupiah rate used only to convert dollar figures on the economy page.
// It is labelled as an approximate end-2024 rate wherever it is used.
export const USD_TO_IDR = 16100;

export const SOURCES = [
  { body: "BPS — Statistics Indonesia", what: "Population, GDP in rupiah, growth, inflation, unemployment, poverty, Gini ratio, labour force, trade. The national statistics office; most headline figures come from its releases." },
  { body: "International Monetary Fund", what: "Nominal GDP in US dollars and GDP per capita, 2024." },
  { body: "World Bank", what: "Population series 2019–2024 and life expectancy, 2023." },
  { body: "UNDP", what: "Human Development Index, 2023/24." },
  { body: "International Labour Organization", what: "Modelled youth unemployment rate, 2024." },
  { body: "Ministry of Finance", what: "Central government debt as a share of GDP, end-2024." },
  { body: "Bank Indonesia", what: "Rupiah per US dollar, end-2024 (approximate)." },
];
