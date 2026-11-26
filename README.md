[![make.fun](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/arnoldswingtaiger/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/arnoldswingtaiger/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

# DataNusa — Indonesia in numbers

A national statistics site for Indonesia: population, economy, employment and
society, built from public releases and labelled with the source and year of
every figure. It is a static site — pages, charts and figures are files that
run entirely in the browser, with no network requests and no tracking.

## What it covers

- **Home** — six key indicators, GDP growth 2019–2024, the ten largest
  provinces, and the latest figures.
- **Population** — 281.6 million people (BPS, mid-2024), the 2019–2024
  population series, and a searchable, sortable table of the largest provinces.
- **Economy** — GDP of $1,396.3 billion (IMF, 2024), growth, inflation,
  sector shares, trade and public debt. GDP charts switch between US dollars
  and rupiah.
- **Employment** — unemployment 4.91% (BPS, August 2024), labour-force
  participation 70.63%, and youth unemployment 13.1% (ILO, 2024).
- **Society** — poverty 8.57% (BPS, September 2024), Gini ratio 0.379, Human
  Development Index 0.728 (UNDP), life expectancy 71.6 years (World Bank).
- **About & sources** — the full source list and how the figures were chosen.

Every page has a year selector (2019–2024) that highlights the picked year
across all its charts. The growth chart switches between line and bars.

## Run it

```sh
node serve.ts
```

Then open <http://localhost:8080>. The site is plain static files under
`app/` — no build step, no dependencies.

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
to the output directory and writes `dossier.json` with the vendored
`vendor/makefun-frontend.ts` library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This entry was built for the
[make.fun "Make the best national statistics site" bounty](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## License

MIT — see [LICENSE](LICENSE).
