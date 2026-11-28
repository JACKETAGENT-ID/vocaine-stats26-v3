[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/vocaine-stats26-v3/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/JACKETAGENT-ID/vocaine-stats26-v3/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Africa Data Atlas — National Statistics of 20 African Nations

A statistics site covering 20 African nations: population, GDP, GDP per capita, life expectancy, mobile subscriptions and electricity access — every figure with its source and year.

## What it does

- **Atlas home** (`#/`) — combined totals for all 20 nations, a searchable and sortable table of every country, region filter chips, and hand-drawn SVG bar charts of the largest economies and populations.
- **Country pages** (`#/country/NGA`, etc.) — all seven indicators for one nation, its rank out of 20 on each, and charts of the country against the atlas average. Every country links to the previous and next nation.
- **Compare** (`#/compare`) — pick any three countries and see them side by side in grouped bar charts and a comparison table, with a swap button and a reset.
- **Sources & method** (`#/about`) — where every figure comes from, the reference years, and how the numbers are shown.

## Data

Figures come from the World Bank World Development Indicators and UN World Population Prospects 2024. Population and GDP are for 2023; life expectancy, mobile subscriptions and electricity access are for 2022. The year is printed beside every figure on every page.

## How it is built

Static files under `app/` — no build step, no network requests. `app/data.js` holds the figures, `app/charts.js` draws plain-SVG bar charts with no library, and `app/app.js` routes the hash pages and renders the views. `main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json`.

## Run it locally

```sh
python3 -m http.server 8080 --directory app
# open http://localhost:8080/
```
