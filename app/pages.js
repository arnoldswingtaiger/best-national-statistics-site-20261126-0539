// Page templates. Each function takes the visitor's current state — the
// picked year, the growth-chart style and the GDP unit — and returns the
// page's HTML. The router in main.js drops the result into <main> and then
// wires the controls the page declares. Nothing here fetches anything: all
// figures come from data.js, and every number is printed with its source.

import { HEADLINES, SERIES, PROVINCES, SECTORS, LATEST_RELEASES, SOURCES, USD_TO_IDR, YEARS } from "./data.js";
import { lineChart, barChart, rankChart } from "./charts.js";

function fmt(n, decimals = 2) {
  return n.toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function fmtInt(n) {
  return n.toLocaleString("en-US");
}

function card({ label, value, unit, source, note, href }) {
  const inner = `<span class="card-label">${label}</span>
    <span class="card-value">${value} <small>${unit}</small></span>
    <span class="card-source">${source}</span>
    ${note ? `<span class="card-note">${note}</span>` : ""}`;
  return href
    ? `<a class="card" href="${href}">${inner}</a>`
    : `<div class="card">${inner}</div>`;
}

function figure({ title, source, body, note }) {
  return `<section class="figure">
    <h3>${title}</h3>
    <p class="figure-source">${source}</p>
    ${body}
    ${note ? `<p class="figure-note">${note}</p>` : ""}
  </section>`;
}

function yearValue(series, year) {
  return series.values[YEARS.indexOf(year)];
}

function chartBlock({ series, state, type }) {
  const maker = type === "bar" ? barChart : lineChart;
  const chart = maker({
    values: series.values,
    unit: series.unit,
    label: `${series.label}, ${YEARS[0]}–${YEARS[YEARS.length - 1]}`,
    highlightYear: state.year,
  });
  const value = yearValue(series, state.year);
  return `${chart}<p class="chart-readout"><strong>${state.year}:</strong> ${fmt(value)}${series.unit === "%" ? "%" : ` ${series.unit}`} <span>· ${series.source}</span></p>`;
}

export function homePage(state) {
  const h = HEADLINES;
  const growth = SERIES.growth;
  const toggle = state.chartType === "bar"
    ? `<button type="button" data-chart-type="line">Line</button><button type="button" data-chart-type="bar" class="on" aria-pressed="true">Bars</button>`
    : `<button type="button" data-chart-type="line" class="on" aria-pressed="true">Line</button><button type="button" data-chart-type="bar">Bars</button>`;
  return `
  <section class="hero">
    <p class="eyebrow">Indonesia · National statistics, 2019–2024</p>
    <h1>Indonesia in numbers</h1>
    <p class="lede">Population, economy, jobs and everyday life — the latest official
    figures for the world's fourth most populous country, each labelled with
    its source and year, on one site that works offline.</p>
  </section>
  <section class="cards" aria-label="Key indicators">
    ${card({ label: "Population", value: fmt(h.population.value, 1), unit: h.population.unit, source: h.population.source, href: "#/population" })}
    ${card({ label: "GDP", value: `$${fmtInt(h.gdpUsd.value)}`, unit: h.gdpUsd.unit, source: h.gdpUsd.source, href: "#/economy" })}
    ${card({ label: "GDP growth", value: fmt(h.growth.value), unit: h.growth.unit, source: h.growth.source, href: "#/economy" })}
    ${card({ label: "Inflation", value: fmt(h.inflation.value), unit: h.inflation.unit, source: h.inflation.source, href: "#/economy" })}
    ${card({ label: "Unemployment", value: fmt(h.unemployment.value), unit: h.unemployment.unit, source: h.unemployment.source, href: "#/employment" })}
    ${card({ label: "Poverty rate", value: fmt(h.poverty.value), unit: h.poverty.unit, source: h.poverty.source, href: "#/society" })}
  </section>
  ${figure({
    title: "Growth, year by year",
    source: `${growth.label} · ${growth.source}`,
    body: `<div class="toggle" role="group" aria-label="Chart style">${toggle}</div>${chartBlock({ series: growth, state, type: state.chartType })}`,
    note: "The economy shrank in 2020, the pandemic year, then grew above 5% in each of 2022, 2023 and 2024.",
  })}
  ${figure({
    title: "Where Indonesians live",
    source: "Ten largest provinces · BPS, mid-2024",
    body: rankChart({ rows: PROVINCES.map((p) => ({ name: p.name, value: p.population })), unit: "million", label: "Population of the ten largest provinces, millions, mid-2024" }),
    note: "Java holds more than half the country: West, East and Central Java alone number about 130 million people.",
  })}
  <section class="releases">
    <h2>Latest figures</h2>
    <ul>
      ${LATEST_RELEASES.map((r) => `<li><strong>${r.figure}.</strong> <span>${r.source}</span></li>`).join("")}
    </ul>
    <p class="figure-note">Each item states the release it comes from. Full source list: <a href="#/about">About &amp; sources</a>.</p>
  </section>`;
}

export function populationPage(state) {
  const h = HEADLINES;
  const pop = SERIES.population;
  return `
  <section class="page-head">
    <p class="eyebrow">People</p>
    <h1>Population</h1>
    <p class="lede">281.6 million people at mid-2024, by the BPS estimate — the fourth
    largest population on earth, spread across 38 provinces and more than
    17,000 islands.</p>
  </section>
  <section class="cards" aria-label="Population indicators">
    ${card({ label: "Population", value: fmt(h.population.value, 1), unit: h.population.unit, source: h.population.source, note: h.population.note })}
    ${card({ label: "Life expectancy", value: fmt(h.lifeExpectancy.value, 1), unit: h.lifeExpectancy.unit, source: h.lifeExpectancy.source, note: h.lifeExpectancy.note })}
    ${card({ label: "Human Development Index", value: fmt(h.hdi.value, 3), unit: h.hdi.unit, source: h.hdi.source, note: h.hdi.note })}
  </section>
  ${figure({
    title: "Population, 2019–2024",
    source: `${pop.label} · ${pop.source}`,
    body: chartBlock({ series: pop, state, type: "line" }),
    note: "This series comes from the World Bank, so its 2024 value (285.1 million) differs slightly from the BPS mid-2024 headline above. Different estimators, both labelled.",
  })}
  <section class="figure">
    <h3>Largest provinces</h3>
    <p class="figure-source">Population, millions · BPS, mid-2024</p>
    <p class="table-tools">
      <label>Search provinces <input type="search" id="province-search" placeholder="Type a province name…" autocomplete="off"></label>
    </p>
    <div class="table-wrap">
      <table id="province-table">
        <thead><tr>
          <th><button type="button" data-sort="name">Province</button></th>
          <th><button type="button" data-sort="population">Population (millions)</button></th>
          <th><button type="button" data-sort="share">Share of Indonesia</button></th>
        </tr></thead>
        <tbody>
          ${PROVINCES.map((p) => `<tr><td>${p.name}</td><td>${fmt(p.population, 1)}</td><td>${fmt((p.population / h.population.value) * 100, 1)}%</td></tr>`).join("")}
        </tbody>
      </table>
    </div>
    <p class="figure-note">Click a column heading to sort. Shares are computed from the 281.6 million national estimate. Indonesia has 38 provinces; these are the ten largest.</p>
  </section>`;
}

export function economyPage(state) {
  const h = HEADLINES;
  const gdp = SERIES.gdpNominal;
  const growth = SERIES.growth;
  const inflation = SERIES.inflation;
  const usd = state.gdpUnit === "usd";
  const toggle = usd
    ? `<button type="button" data-gdp-unit="usd" class="on" aria-pressed="true">US dollars</button><button type="button" data-gdp-unit="idr">Rupiah</button>`
    : `<button type="button" data-gdp-unit="usd">US dollars</button><button type="button" data-gdp-unit="idr" class="on" aria-pressed="true">Rupiah</button>`;
  const gdpValues = usd ? gdp.values : gdp.values.map((v) => Math.round((v * USD_TO_IDR) / 1000));
  const gdpUnit = usd ? "billion US dollars" : "trillion rupiah";
  const gdpValue = usd ? `$${fmtInt(yearValue(gdp, state.year))}` : `Rp ${fmtInt(Math.round((yearValue(gdp, state.year) * USD_TO_IDR) / 1000))} trillion`;
  return `
  <section class="page-head">
    <p class="eyebrow">Money</p>
    <h1>Economy</h1>
    <p class="lede">A $1.4 trillion economy that grew 5.03% in 2024, with inflation down
    to 1.57% — and a trade surplus of $31.0 billion.</p>
  </section>
  <section class="cards" aria-label="Economy indicators">
    ${card({ label: "GDP", value: `$${fmtInt(h.gdpUsd.value)}`, unit: h.gdpUsd.unit, source: h.gdpUsd.source, note: h.gdpRupiah.value.toLocaleString("en-US") + " trillion rupiah (BPS)." })}
    ${card({ label: "GDP per person", value: `$${fmtInt(h.gdpPerCapita.value)}`, unit: h.gdpPerCapita.unit, source: h.gdpPerCapita.source })}
    ${card({ label: "GDP growth", value: fmt(h.growth.value), unit: h.growth.unit, source: h.growth.source })}
    ${card({ label: "Inflation", value: fmt(h.inflation.value), unit: h.inflation.unit, source: h.inflation.source, note: h.inflation.note })}
    ${card({ label: "Exports", value: `$${fmtInt(h.exports.value)}`, unit: h.exports.unit, source: h.exports.source })}
    ${card({ label: "Trade surplus", value: `$${fmt(h.tradeSurplus.value, 1)}`, unit: h.tradeSurplus.unit, source: h.tradeSurplus.source, note: `Imports $${fmtInt(h.imports.value)} billion.` })}
  </section>
  ${figure({
    title: "The size of the economy",
    source: `${gdp.label} · ${gdp.source}`,
    body: `<div class="toggle" role="group" aria-label="GDP currency">${toggle}</div>${lineChart({ values: gdpValues, unit: "", label: `Nominal GDP, ${YEARS[0]}–${YEARS[YEARS.length - 1]}`, highlightYear: state.year })}<p class="chart-readout"><strong>${state.year}:</strong> ${gdpValue} <span>· ${gdp.source}</span></p>`,
    note: usd
      ? "Nominal GDP in current US dollars."
      : `Converted at about Rp ${fmtInt(USD_TO_IDR)} per dollar, the end-2024 Bank Indonesia rate — approximate, for comparison only.`,
  })}
  ${figure({
    title: "Growth and prices",
    source: "BPS",
    body: `<div class="chart-pair">${chartBlock({ series: growth, state, type: "bar" })}${chartBlock({ series: inflation, state, type: "line" })}</div>`,
    note: "Growth (bars) against inflation (line): prices spiked to 5.51% in December 2022, then fell back as growth held above 5%.",
  })}
  ${figure({
    title: "What the economy makes",
    source: "Shares of nominal GDP, 2024 · BPS, approximate",
    body: rankChart({ rows: SECTORS.map((s) => ({ name: s.name, value: s.share })), unit: "%", label: "Share of GDP by sector, 2024" }),
    note: "Manufacturing is the largest single sector at about a fifth of GDP; services and trade make up most of the rest.",
  })}
  <section class="figure">
    <h3>Public money</h3>
    <p class="figure-source">Ministry of Finance and Bank Indonesia, end-2024</p>
    <dl class="facts">
      <div><dt>Government debt</dt><dd>${fmt(h.govDebt.value, 1)}% of GDP</dd></div>
      <div><dt>Rupiah per US dollar</dt><dd>about ${fmtInt(h.exchangeRate.value)}</dd></div>
      <div><dt>Exports</dt><dd>$${fmtInt(h.exports.value)} billion</dd></div>
      <div><dt>Imports</dt><dd>$${fmtInt(h.imports.value)} billion</dd></div>
    </dl>
    <p class="figure-note">Debt near 39% of GDP is low by the standards of large economies, and the trade surplus has run for several years.</p>
  </section>`;
}

export function employmentPage(state) {
  const h = HEADLINES;
  const unemp = SERIES.unemployment;
  return `
  <section class="page-head">
    <p class="eyebrow">Work</p>
    <h1>Employment</h1>
    <p class="lede">147.1 million people in the labour force, 70.63% of working-age
    Indonesians taking part — and unemployment at its lowest since before
    the pandemic.</p>
  </section>
  <section class="cards" aria-label="Employment indicators">
    ${card({ label: "Unemployment", value: fmt(h.unemployment.value), unit: h.unemployment.unit, source: h.unemployment.source, note: h.unemployment.note })}
    ${card({ label: "Labour force", value: fmt(h.labourForce.value, 1), unit: h.labourForce.unit, source: h.labourForce.source, note: h.labourForce.note })}
    ${card({ label: "Participation", value: fmt(h.participation.value), unit: h.participation.unit, source: h.participation.source, note: h.participation.note })}
    ${card({ label: "Youth unemployment", value: fmt(h.youthUnemployment.value, 1), unit: h.youthUnemployment.unit, source: h.youthUnemployment.source, note: h.youthUnemployment.note })}
  </section>
  ${figure({
    title: "Unemployment, 2019–2024",
    source: `${unemp.label} · ${unemp.source}`,
    body: chartBlock({ series: unemp, state, type: "line" }),
    note: "Unemployment jumped to 7.07% in August 2020 as the pandemic hit jobs, then fell every year after, reaching 4.91% in 2024.",
  })}
  <section class="figure">
    <h3>Reading the numbers</h3>
    <p class="figure-source">BPS labour force survey, August 2024 · ILO, 2024</p>
    <p>Seven in ten working-age Indonesians are in the labour force — working
    or looking for work. The headline rate counts people without work who are
    available and looking; young people aged 15–24 face a much tougher market
    at 13.1%, nearly three times the national rate, which is why first jobs
    dominate the policy debate.</p>
  </section>`;
}

export function societyPage(state) {
  const h = HEADLINES;
  const poverty = SERIES.poverty;
  return `
  <section class="page-head">
    <p class="eyebrow">People's lives</p>
    <h1>Society</h1>
    <p class="lede">Poverty at 8.57% — the lowest on record — and a Human Development Index
    of 0.728. The gains are real; the gaps between regions remain wide.</p>
  </section>
  <section class="cards" aria-label="Society indicators">
    ${card({ label: "Poverty rate", value: fmt(h.poverty.value), unit: h.poverty.unit, source: h.poverty.source, note: h.poverty.note })}
    ${card({ label: "Gini ratio", value: fmt(h.gini.value, 3), unit: h.gini.unit, source: h.gini.source, note: h.gini.note })}
    ${card({ label: "Human Development Index", value: fmt(h.hdi.value, 3), unit: h.hdi.unit, source: h.hdi.source, note: h.hdi.note })}
    ${card({ label: "Life expectancy", value: fmt(h.lifeExpectancy.value, 1), unit: h.lifeExpectancy.unit, source: h.lifeExpectancy.source, note: h.lifeExpectancy.note })}
  </section>
  ${figure({
    title: "Poverty, 2019–2024",
    source: `${poverty.label} · ${poverty.source}`,
    body: chartBlock({ series: poverty, state, type: "bar" }),
    note: "Poverty rose in 2020 with the pandemic, then fell for four straight years to 8.57% in September 2024 — 24.06 million people.",
  })}
  <section class="figure">
    <h3>Inequality and development</h3>
    <p class="figure-source">BPS, September 2024 · UNDP, 2023/24 · World Bank, 2023</p>
    <p>The Gini ratio of 0.379 puts Indonesia in the middle of the world's
    inequality range. Human development (0.728) places the country in UNDP's
    high human development group, and life expectancy of 71.6 years has risen
    steadily for a decade — the quiet backdrop to the faster-moving economic
    numbers above.</p>
  </section>`;
}

export function aboutPage() {
  return `
  <section class="page-head">
    <p class="eyebrow">About</p>
    <h1>About DataNusa</h1>
    <p class="lede">DataNusa is an independent guide to Indonesia's official statistics.
    It is not affiliated with BPS or any government body. Every figure on
    this site is compiled from public releases and labelled with its source
    and reference period.</p>
  </section>
  <section class="figure">
    <h3>How the figures were chosen</h3>
    <p>Headline figures are the latest available from each publisher at the
    time of writing, and every series runs 2019–2024 so years can be compared
    like with like. Where two reputable sources disagree — the BPS population
    estimate and the World Bank series, for example — both are shown and the
    difference is named rather than hidden. Converted figures (dollars to
    rupiah) are marked approximate and state the rate used.</p>
  </section>
  <section class="figure">
    <h3>Sources</h3>
    <ul class="sources">
      ${SOURCES.map((s) => `<li><strong>${s.body}.</strong> ${s.what}</li>`).join("")}
    </ul>
    <p class="figure-note">Figures are rounded as published. If a release is revised, the figure here may differ from the newest revision — check the publisher for the latest vintage.</p>
  </section>
  <section class="figure">
    <h3>About this site</h3>
    <p>DataNusa is a static site: its pages, charts and figures are files that
    run entirely in your browser, with no network requests and no tracking.
    It was built as an entry for a national-statistics-site competition.</p>
  </section>`;
}
