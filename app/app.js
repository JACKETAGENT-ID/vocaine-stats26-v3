// Africa Data Atlas — router and views. Hash routes:
//   #/                 atlas home (table + charts)
//   #/country/NGA      one country's full statistics page
//   #/compare           side-by-side comparison of up to 3 countries
//   #/about             sources, method and coverage
import { COUNTRIES, META, REGIONS, countryByCode, atlasTotals, averageOf, rankOf } from "./data.js";
import { hbarChart, groupedBars, vsAverageChart, fmtMillions, fmtBillions, fmtDollars, fmtNumber } from "./charts.js";

window.__atlasAvg = averageOf;

const view = document.getElementById("view");
const COMPARE_COLORS = ["#2f7d4f", "#c2410c", "#b45309"];

let sortKey = "gdp";
let sortDir = -1;
let regionFilter = "All regions";
let searchText = "";

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function setActiveNav(name) {
  document.querySelectorAll("header.top nav a").forEach((a) => {
    a.classList.toggle("active", a.dataset.nav === name);
  });
}

function sortedCountries() {
  let list = COUNTRIES.filter((c) => regionFilter === "All regions" || c.region === regionFilter);
  if (searchText) {
    const q = searchText.toLowerCase();
    list = list.filter((c) => c.name.toLowerCase().includes(q) || c.capital.toLowerCase().includes(q));
  }
  return [...list].sort((a, b) => (a[sortKey] - b[sortKey]) * sortDir);
}

function sortArrow(key) {
  return sortKey === key ? (sortDir === -1 ? " ▼" : " ▲") : "";
}

function renderHome() {
  setActiveNav("home");
  const t = atlasTotals();
  const topGdp = [...COUNTRIES].sort((a, b) => b.gdp - a.gdp).slice(0, 5).map((c) => ({
    label: c.name, value: c.gdp, note: fmtBillions(c.gdp),
  }));
  const topPop = [...COUNTRIES].sort((a, b) => b.population - a.population).slice(0, 5).map((c) => ({
    label: c.name, value: c.population, note: fmtMillions(c.population),
  }));
  const rows = sortedCountries();
  view.innerHTML =
    '<section class="hero"><h1>Twenty nations, one atlas</h1>' +
    '<p class="lede">Population, GDP, life expectancy, mobile subscriptions and electricity access for 20 African nations — every figure with its source and year. Pick a country to open its full page, or compare three side by side.</p>' +
    '<div class="totals">' +
    '<div class="total-card"><div class="num">' + fmtMillions(t.totalPop) + '</div><div class="lbl">Combined population, 2023</div></div>' +
    '<div class="total-card"><div class="num">' + fmtBillions(t.totalGdp) + '</div><div class="lbl">Combined GDP, 2023</div></div>' +
    '<div class="total-card"><div class="num">' + fmtNumber(t.avgLife, 1) + ' yrs</div><div class="lbl">Average life expectancy, 2022</div></div>' +
    '<div class="total-card"><div class="num">' + fmtNumber(t.avgElec, 1) + '%</div><div class="lbl">Average electricity access, 2022</div></div>' +
    "</div></section>" +
    '<h2>All 20 countries</h2>' +
    '<div class="controls"><label for="q">Search</label>' +
    '<input type="search" id="q" placeholder="Country or capital…" value="' + esc(searchText) + '" aria-label="Search countries">' +
    '<label for="region">Region</label><select id="region">' +
    REGIONS.map((r) => '<option' + (r === regionFilter ? " selected" : "") + ">" + r + "</option>").join("") +
    "</select></div>" +
    '<div class="chips" role="group" aria-label="Filter by region">' +
    REGIONS.map((r) => '<button class="chip" data-region="' + esc(r) + '" aria-pressed="' + (r === regionFilter) + '">' + r + "</button>").join("") +
    "</div>" +
    '<p class="small">' + rows.length + ' of 20 countries shown. Click a column heading to sort. Click a country name to open its page.</p>' +
    '<div class="table-wrap"><table><thead><tr>' +
    '<th><button class="sort" data-sort="name">Country' + sortArrow("name") + "</button></th>" +
    '<th><button class="sort" data-sort="population">Population (2023)' + sortArrow("population") + "</button></th>" +
    '<th><button class="sort" data-sort="gdp">GDP (2023)' + sortArrow("gdp") + "</button></th>" +
    '<th><button class="sort" data-sort="gdpPerCapita">GDP per capita (2023)' + sortArrow("gdpPerCapita") + "</button></th>" +
    '<th><button class="sort" data-sort="lifeExpectancy">Life expectancy (2022)' + sortArrow("lifeExpectancy") + "</button></th>" +
    '<th><button class="sort" data-sort="electricity">Electricity (2022)' + sortArrow("electricity") + "</button></th>" +
    "</tr></thead><tbody>" +
    rows.map((c) =>
      "<tr><td><a href=\"#/country/" + c.code + "\">" + esc(c.name) + "</a></td>" +
      "<td>" + fmtMillions(c.population) + "</td>" +
      "<td>" + fmtBillions(c.gdp) + "</td>" +
      "<td>" + fmtDollars(c.gdpPerCapita) + "</td>" +
      "<td>" + fmtNumber(c.lifeExpectancy, 1) + " yrs</td>" +
      "<td>" + fmtNumber(c.electricity, 1) + "%</td></tr>"
    ).join("") +
    "</tbody></table></div>" +
    '<div class="chart-card"><h2>Largest economies</h2>' + hbarChart(topGdp, "GDP, US$ billions, 2023") +
    '<p class="legend">Source: World Bank WDI, 2023. Egypt leads the atlas on total GDP; Libya leads on GDP per person.</p></div>' +
    '<div class="chart-card"><h2>Largest populations</h2>' + hbarChart(topPop, "Population, millions, 2023") +
    '<p class="legend">Source: UN World Population Prospects 2024. Nigeria alone holds about one in five people in this atlas.</p></div>' +
    '<div class="notice"><strong>How to read this atlas:</strong> population and GDP are for 2023; life expectancy, mobile subscriptions and electricity access are for 2022, the latest year the World Bank published for those series. Every country page repeats the year beside each figure.</div>';

  document.getElementById("q").addEventListener("input", (e) => { searchText = e.target.value; renderHomeKeepFocus(); });
  document.getElementById("region").addEventListener("change", (e) => { regionFilter = e.target.value; renderHome(); });
  document.querySelectorAll(".chip").forEach((b) => b.addEventListener("click", () => { regionFilter = b.dataset.region; renderHome(); }));
  document.querySelectorAll("button.sort").forEach((b) => b.addEventListener("click", () => {
    const key = b.dataset.sort;
    if (sortKey === key) sortDir = -sortDir;
    else { sortKey = key; sortDir = key === "name" ? 1 : -1; }
    renderHome();
  }));
}

function renderHomeKeepFocus() {
  const pos = document.getElementById("q").selectionStart;
  renderHome();
  const q = document.getElementById("q");
  q.focus();
  q.setSelectionRange(pos, pos);
}

function renderCountry(code) {
  const c = countryByCode(code);
  if (!c) {
    view.innerHTML = '<h1>Country not found</h1><p>No country with code ' + esc(code) + ' is in this atlas. <a href="#/">Back to the atlas home</a>.</p>';
    return;
  }
  setActiveNav("home");
  const others = COUNTRIES.filter((x) => x.code !== code);
  const prev = others.length ? COUNTRIES[(COUNTRIES.indexOf(c) + COUNTRIES.length - 1) % COUNTRIES.length] : null;
  const next = COUNTRIES[(COUNTRIES.indexOf(c) + 1) % COUNTRIES.length];
  view.innerHTML =
    '<p class="kicker">' + esc(c.region) + " · " + esc(c.code) + '</p>' +
    "<h1>" + esc(c.name) + '<span class="rank-badge">#' + rankOf(code, "gdp") + " by GDP in this atlas</span></h1>" +
    "<p>Capital: <strong>" + esc(c.capital) + "</strong> · Land area: <strong>" + fmtNumber(c.area, 0) + " km²</strong></p>" +
    '<div class="fact-grid">' +
    '<div class="fact"><div class="v">' + fmtMillions(c.population) + '</div><div class="k">Population (2023)</div><div class="r">Rank #' + rankOf(code, "population") + " of 20</div></div>" +
    '<div class="fact"><div class="v">' + fmtBillions(c.gdp) + '</div><div class="k">GDP (2023)</div><div class="r">Rank #' + rankOf(code, "gdp") + " of 20</div></div>" +
    '<div class="fact"><div class="v">' + fmtDollars(c.gdpPerCapita) + '</div><div class="k">GDP per capita (2023)</div><div class="r">Rank #' + rankOf(code, "gdpPerCapita") + " of 20</div></div>" +
    '<div class="fact"><div class="v">' + fmtNumber(c.lifeExpectancy, 1) + ' yrs</div><div class="k">Life expectancy (2022)</div><div class="r">Rank #' + rankOf(code, "lifeExpectancy") + " of 20</div></div>" +
    '<div class="fact"><div class="v">' + fmtNumber(c.mobileSubs, 1) + '</div><div class="k">Mobile subscriptions per 100 people (2022)</div><div class="r">Rank #' + rankOf(code, "mobileSubs") + " of 20</div></div>" +
    '<div class="fact"><div class="v">' + fmtNumber(c.electricity, 1) + '%</div><div class="k">Electricity access (2022)</div><div class="r">Rank #' + rankOf(code, "electricity") + " of 20</div></div>" +
    "</div>" +
    '<div class="chart-card"><h2>' + esc(c.name) + " against the atlas average</h2>" +
    vsAverageChart(c, "gdpPerCapita", "GDP per capita, US$, 2023", fmtDollars) +
    vsAverageChart(c, "lifeExpectancy", "Life expectancy, years, 2022", (v) => fmtNumber(v, 1) + " yrs") +
    vsAverageChart(c, "electricity", "Electricity access, % of population, 2022", (v) => fmtNumber(v, 1) + "%") +
    '<p class="legend"><span class="swatch" style="background:#2f7d4f"></span>' + esc(c.name) + ' &nbsp; <span class="swatch" style="background:#c2410c"></span>Atlas average of all 20 nations.</p></div>' +
    '<h2>All figures for ' + esc(c.name) + "</h2>" +
    '<dl class="meta">' +
    "<dt>Population</dt><dd>" + fmtMillions(c.population) + " (2023, UN World Population Prospects 2024)</dd>" +
    "<dt>GDP</dt><dd>" + fmtBillions(c.gdp) + " (2023, World Bank WDI)</dd>" +
    "<dt>GDP per capita</dt><dd>" + fmtDollars(c.gdpPerCapita) + " (2023, World Bank WDI)</dd>" +
    "<dt>Life expectancy</dt><dd>" + fmtNumber(c.lifeExpectancy, 1) + " years at birth (2022, World Bank WDI)</dd>" +
    "<dt>Mobile subscriptions</dt><dd>" + fmtNumber(c.mobileSubs, 1) + " per 100 people (2022, World Bank WDI)</dd>" +
    "<dt>Electricity access</dt><dd>" + fmtNumber(c.electricity, 1) + "% of the population (2022, World Bank WDI)</dd>" +
    "<dt>Land area</dt><dd>" + fmtNumber(c.area, 0) + " km²</dd>" +
    "</dl>" +
    '<p><a class="sans" href="#/compare?a=' + c.code + '">Compare ' + esc(c.name) + ' with two other countries →</a></p>' +
    '<p class="sans"><a href="#/country/' + prev.code + '">← ' + esc(prev.name) + '</a> &nbsp;·&nbsp; <a href="#/">All countries</a> &nbsp;·&nbsp; <a href="#/country/' + next.code + '">' + esc(next.name) + " →</a></p>" +
    '<div class="sources"><h3>Sources</h3><ul>' +
    META.sources.map((s) => "<li>" + esc(s) + "</li>").join("") +
    "</ul><p class=\"small\">Compiled " + esc(META.compiled) + ". Figures are rounded for display.</p></div>";
}

function compareOptions(selected) {
  return COUNTRIES.map((c) => '<option value="' + c.code + '"' + (c.code === selected ? " selected" : "") + ">" + esc(c.name) + "</option>").join("");
}

function renderCompare() {
  setActiveNav("compare");
  const params = new URLSearchParams(location.hash.split("?")[1] || "");
  const picks = [
    params.get("a") || "NGA",
    params.get("b") || "EGY",
    params.get("c") || "ZAF",
  ];
  const chosen = picks.map((p) => countryByCode(p)).filter(Boolean);
  const indicators = [
    { key: "population", label: "Population (2023)", fmt: fmtMillions },
    { key: "gdp", label: "GDP, US$ bn (2023)", fmt: fmtBillions },
    { key: "gdpPerCapita", label: "GDP per capita, US$ (2023)", fmt: fmtDollars },
    { key: "lifeExpectancy", label: "Life expectancy, yrs (2022)", fmt: (v) => fmtNumber(v, 1) },
    { key: "mobileSubs", label: "Mobile subs per 100 (2022)", fmt: (v) => fmtNumber(v, 1) },
    { key: "electricity", label: "Electricity access, % (2022)", fmt: (v) => fmtNumber(v, 1) + "%" },
  ];
  let html =
    "<h1>Compare countries</h1>" +
    "<p>Pick up to three nations and see them side by side. Every figure carries its year; sources are listed on the <a href=\"#/about\">Sources &amp; method</a> page.</p>" +
    '<div class="controls">' +
    ["a", "b", "c"].map((slot, i) =>
      '<label>Country ' + (i + 1) + ' <select data-slot="' + slot + '">' + compareOptions(picks[i]) + "</select></label>"
    ).join("") +
    '<button id="swapBtn" type="button">Swap first two</button>' +
    '<a class="sans" href="#/compare?a=NGA&b=EGY&c=ZAF"><button type="button" class="ghost">Reset to Nigeria · Egypt · South Africa</button></a>' +
    "</div>";
  if (chosen.length >= 2) {
    html += '<div class="compare-grid">' + chosen.map((c, i) =>
      '<div class="compare-card"><h3><a href="#/country/' + c.code + '">' + esc(c.name) + "</a></h3>" +
      '<div class="big">' + fmtBillions(c.gdp) + '</div><p class="small">GDP, 2023 · ' + esc(c.region) + "<br>Capital " + esc(c.capital) + "</p></div>"
    ).join("") + "</div>";
    indicators.forEach((ind) => {
      const series = chosen.map((c, i) => ({ name: c.name, value: c[ind.key], color: COMPARE_COLORS[i % 3], note: ind.fmt(c[ind.key]) }));
      const max = Math.max.apply(null, chosen.map((c) => c[ind.key]));
      html += '<div class="chart-card"><h2>' + ind.label + "</h2>" + groupedBars(series, ind.label, max) + "</div>";
    });
    html += '<div class="table-wrap"><table><thead><tr><th>Indicator</th>' +
      chosen.map((c) => "<th>" + esc(c.name) + "</th>").join("") + "</tr></thead><tbody>" +
      indicators.map((ind) =>
        "<tr><td>" + ind.label + "</td>" + chosen.map((c) => "<td>" + ind.fmt(c[ind.key]) + "</td>").join("") + "</tr>"
      ).join("") +
      "</tbody></table></div>";
  } else {
    html += '<p class="notice">Pick at least two different countries to compare.</p>';
  }
  view.innerHTML = html;
  document.querySelectorAll("select[data-slot]").forEach((sel) => sel.addEventListener("change", () => {
    const q = new URLSearchParams();
    document.querySelectorAll("select[data-slot]").forEach((s) => q.set(s.dataset.slot, s.value));
    location.hash = "#/compare?" + q.toString();
  }));
  document.getElementById("swapBtn").addEventListener("click", () => {
    const sels = [...document.querySelectorAll("select[data-slot]")];
    const tmp = sels[0].value;
    sels[0].value = sels[1].value;
    sels[1].value = tmp;
    sels[0].dispatchEvent(new Event("change"));
  });
}

function renderAbout() {
  setActiveNav("about");
  view.innerHTML =
    "<h1>Sources &amp; method</h1>" +
    "<p>Africa Data Atlas covers 20 African nations across five regions — North, West, East, Central and Southern Africa — chosen as the continent's largest economies and populations, so the atlas spans the full range from Libya's $7,339 GDP per person to DR Congo's $644.</p>" +
    "<h2>Where every figure comes from</h2><ul>" +
    META.sources.map((s) => "<li>" + esc(s) + "</li>").join("") +
    "</ul>" +
    "<h2>Reference years</h2>" +
    "<p>Population and GDP are for <strong>2023</strong>. Life expectancy, mobile subscriptions and electricity access are for <strong>2022</strong> — the latest year the World Bank published for those series when this atlas was compiled in November 2026. The year is printed beside every figure on every page, including the tables and the charts.</p>" +
    "<h2>How the figures are shown</h2>" +
    "<p>Figures are rounded for display: population to one decimal in millions, GDP to one decimal in billions of US dollars, GDP per capita to the nearest dollar. Ranks are computed across all 20 nations in the atlas. The charts are drawn by this site itself as plain SVG — no chart library, no network request.</p>" +
    "<h2>What this atlas does not do</h2>" +
    "<p>It does not forecast, it does not track live prices, and it does not mix years without saying so. When a newer edition of the World Development Indicators is published, the atlas is re-compiled and the years above move with it.</p>" +
    '<p><a href="#/">Back to the atlas home →</a></p>';
}

function route() {
  const hash = location.hash || "#/";
  const path = hash.replace(/^#\/?/, "").split("?")[0];
  const parts = path.split("/");
  if (parts[0] === "country" && parts[1]) renderCountry(parts[1].toUpperCase());
  else if (parts[0] === "compare") renderCompare();
  else if (parts[0] === "about") renderAbout();
  else renderHome();
  window.scrollTo(0, 0);
}

window.addEventListener("hashchange", route);
route();
