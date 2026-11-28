// Views for Statistik Indonesia. Every view renders from data.js only.
import { META, YEARS, SERIES, INDICATORS, THEMES, PROVINCES, ASEAN, RELEASES, SOURCES, fmt, indicatorsByTheme, searchIndicators } from "./data.js";
import { lineChart, barChart } from "./charts.js";

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const kpi = (v, l, s) => `<div class="kpi"><div class="v">${v}</div><div class="l">${l}</div><div class="s">${s}</div></div>`;
const srcLine = (source, year) => `<p class="src">Source: ${esc(source)} · Reference year ${year}</p>`;
function indTable(list) {
  return `<table><thead><tr><th>Indicator</th><th class="num">Value</th><th>Year</th><th>Source</th><th>Notes</th></tr></thead><tbody>${
    list.map((i) => `<tr><td><strong>${esc(i.name)}</strong></td><td class="num"><strong>${esc(i.value)}</strong></td><td>${i.year}</td><td>${esc(i.source)}</td><td class="small">${esc(i.note)}</td></tr>`).join("")
  }</tbody></table>`;
}
function chartCard(id, title, source, extra = "") {
  return `<div class="card"><h3>${title}</h3><canvas class="chart" id="${id}" height="260"></canvas>${extra}<p class="src">Source: ${esc(source)} · 2015–2024</p></div>`;
}
function draw(id, fn) { const c = document.getElementById(id); if (c) fn(c); }

export function viewHome() {
  return `
  <h1>Indonesia in numbers</h1>
  <p class="lede">The world's fourth most populous country and Southeast Asia's largest economy — <strong>283.5 million people</strong> and a <strong>$1.40 trillion economy</strong> in 2024 — in one place, with a source and a reference year on every figure.</p>
  <div class="kpis">
    ${kpi("283.5m", "Population", "World Bank, 2024 · 4th in the world")}
    ${kpi("$1,396 bn", "GDP", "World Bank, 2024 · 16th in the world")}
    ${kpi("5.03%", "Real GDP growth", "BPS, 2024")}
    ${kpi("1.57%", "Inflation (BPS)", "BPS, 2024 · target 2–4%")}
    ${kpi("4.91%", "Unemployment (BPS)", "BPS, Aug 2024")}
    ${kpi("8.57%", "Poverty rate", "BPS, Sep 2024")}
    ${kpi("71.3 yrs", "Life expectancy", "World Bank, 2024")}
    ${kpi("99.9%", "Electricity access", "World Bank, 2024")}
  </div>
  <div class="toc">
    <a href="#/population">👥 Population</a><a href="#/economy">📈 Economy</a><a href="#/labour">💼 Labour</a><a href="#/prices">🏷️ Prices</a><a href="#/trade">🚢 Trade</a><a href="#/health">🏥 Health</a><a href="#/education">🎓 Education</a><a href="#/energy">⚡ Energy</a><a href="#/compare">🌏 ASEAN comparison</a><a href="#/explorer">🔍 Indicator explorer</a>
  </div>
  <div class="grid2">
    ${chartCard("c-pop", "Population, 2015–2024 (million)", "World Bank WDI")}
    ${chartCard("c-gdp", "Real GDP growth, 2015–2024 (%)", "BPS / World Bank")}
  </div>
  <div class="grid2">
    ${chartCard("c-infl", "Inflation, 2015–2024 (% y/y)", "BPS")}
    ${chartCard("c-pov", "Poverty rate, 2015–2024 (%)", "BPS")}
  </div>
  <div class="card"><h3>Latest releases</h3>
    <table><thead><tr><th>Date</th><th>Release</th><th>Section</th></tr></thead><tbody>
    ${RELEASES.map((r) => `<tr><td>${esc(r.date)}</td><td>${esc(r.title)}</td><td><span class="pill">${esc(r.section)}</span></td></tr>`).join("")}
    </tbody></table></div>
  <div class="card"><h3>How to read this site</h3>
    <p>Two reputable sources sometimes disagree — for example BPS puts unemployment at <strong>4.91%</strong> (survey, August 2024) while the ILO-modelled World Bank figure is <strong>3.2%</strong> (2025). We show both and label the method, rather than picking the flattering one. Figures marked “est.” are estimates as published. The <a href="#/sources">Sources &amp; methods</a> page lists every publisher and explains the differences.</p>
    <p class="small">Country facts: capital Jakarta · 38 provinces · currency rupiah (IDR) · 17,000+ islands · area 1.90 million km² · member of ASEAN, G20 and (since 2025) BRICS.</p>
  </div>`;
}
export function afterHome() {
  draw("c-pop", (c) => lineChart(c, YEARS, SERIES.population.values, { decimals: 1 }));
  draw("c-gdp", (c) => lineChart(c, YEARS, SERIES.gdpGrowth.values, { decimals: 1, color: "#b45309" }));
  draw("c-infl", (c) => lineChart(c, YEARS, SERIES.inflation.values, { decimals: 1, color: "#15803d" }));
  draw("c-pov", (c) => lineChart(c, YEARS, SERIES.poverty.values, { decimals: 1, color: "#7c3aed" }));
}

function themePage(theme, title, intro, chartHtml) {
  const list = indicatorsByTheme(theme);
  return `<h1>${title}</h1><p class="lede">${intro}</p>${chartHtml}
  <h2>Key indicators — ${esc(theme)} (${list.length})</h2>${indTable(list)}
  <p class="small">All ${INDICATORS.length} indicators are searchable in the <a href="#/explorer">indicator explorer</a>.</p>`;
}

export function viewPopulation() {
  return themePage("Population", "Population & demography",
    "283.5 million people in 2024 — growing 0.81% a year, with a median age under 30. Java alone holds more than half the country on 7% of its land.",
    `<div class="grid2">${chartCard("c-pop2", "Population, 2015–2024 (million)", "World Bank WDI")}${chartCard("c-age", "Age structure, 2024 (% of population)", "World Bank WDI")}</div>
     <div class="card"><h3>Largest provinces (BPS mid-2024 projections)</h3>
     <table><thead><tr><th>Province</th><th>Capital</th><th class="num">Population (m)</th><th class="num">Share of Indonesia</th><th></th></tr></thead><tbody>
     ${PROVINCES.map((p) => `<tr><td><strong>${esc(p.name)}</strong></td><td>${esc(p.capital)}</td><td class="num">${fmt(p.pop, 2)}</td><td class="num">${fmt(p.share, 1)}%</td><td><div class="bar"><i style="width:${Math.round(p.share * 5.6)}%"></i></div></td></tr>`).join("")}
     </tbody></table><p class="src">Source: BPS mid-2024 population projections. The ten provinces listed hold about 72% of the population; Java's six provinces hold about 55%.</p></div>`);
}
export function afterPopulation() {
  draw("c-pop2", (c) => lineChart(c, YEARS, SERIES.population.values, { decimals: 1 }));
  draw("c-age", (c) => barChart(c, ["Aged 0–14", "Aged 15–64", "Aged 65+"], [24.6, 68.1, 7.3], { decimals: 1, color: "#0e7490" }));
}

export function viewEconomy() {
  const p = themePage("Economy", "Economy — GDP, growth & income",
    "A $1.40 trillion economy in 2024, growing 5.03% — the 16th largest in the world, and the only Southeast Asian economy above $1 trillion. GDP per person is $4,925, but $16,515 in purchasing-power terms.",
    `<div class="grid2">${chartCard("c-gdpg", "Real GDP growth, 2015–2024 (%)", "BPS / World Bank")}${chartCard("c-gdpu", "GDP, current US$ (billion), 2015–2024", "World Bank WDI")}</div>
     <div class="card"><h3>GDP by year</h3><table><thead><tr><th>Year</th><th class="num">GDP (US$ bn)</th><th class="num">Growth (%)</th><th class="num">GDP per capita (US$)</th></tr></thead><tbody>
     ${YEARS.map((y, i) => `<tr${y === 2024 ? ' class="hl"' : ""}><td>${y}</td><td class="num">${fmt(SERIES.gdpUsd.values[i], 0)}</td><td class="num">${SERIES.gdpGrowth.values[i] > 0 ? "+" : ""}${fmt(SERIES.gdpGrowth.values[i], 1)}</td><td class="num">${y === 2024 ? "4,925" : "—"}</td></tr>`).join("")}
     </tbody></table>${srcLine("World Bank WDI; growth: BPS", "2024")}</div>`);
  return p;
}
export function afterEconomy() {
  draw("c-gdpg", (c) => lineChart(c, YEARS, SERIES.gdpGrowth.values, { decimals: 1, color: "#b45309" }));
  draw("c-gdpu", (c) => barChart(c, YEARS.map(String), SERIES.gdpUsd.values, { decimals: 0, highlight: 9 }));
}

export function viewLabour() {
  const p = themePage("Labour", "Labour market",
    "A labour force of about 143 million and a working-age population over 210 million. Unemployment has fallen from 11.2% (2005) to 4.9% — but most jobs are still informal, and youth unemployment is 13.0%.",
    `<div class="grid2">${chartCard("c-unemp", "Unemployment rate, BPS, 2015–2024 (%)", "BPS (Sakernas)")}<div class="card"><h3>The two unemployment numbers</h3>
    <p><strong>4.91%</strong> — BPS survey (Sakernas, August 2024), the official headline rate.</p>
    <p><strong>3.2%</strong> — ILO-modelled estimate (World Bank, 2025), built for cross-country comparison.</p>
    <p>They measure different things with different methods. This site shows both and never mixes them.</p>
    <div class="warn">Job quality lags the headline: workers leaving agriculture have mostly moved into wholesale and retail trade, not manufacturing, and about 59% of employment is informal (ILO/IZA estimate).</div></div></div>`);
  return p;
}
export function afterLabour() { draw("c-unemp", (c) => lineChart(c, YEARS, SERIES.unemployment.values, { decimals: 1, color: "#b91c1c" })); }

export function viewPrices() {
  const p = themePage("Prices", "Prices & inflation",
    "Inflation was 1.57% in 2024 on the BPS measure — the lowest of the decade and below Bank Indonesia's 2–4% target band — after peaking at 5.95% in September 2022. Food is about 20% of the CPI basket, so rice prices move the headline.",
    `<div class="grid2">${chartCard("c-cpi", "Consumer price inflation (BPS), 2015–2024 (%)", "BPS")}<div class="card"><h3>Why two inflation numbers?</h3>
    <p><strong>1.57%</strong> — BPS headline CPI inflation, 2024.</p>
    <p><strong>2.18%</strong> — World Bank CPI series, 2024. Different basket weights and method.</p>
    <p>Bank Indonesia targets inflation of <strong>2–4%</strong>. Core inflation (excluding volatile food and administered prices) was about 2.4% in 2024.</p>
    <p class="small">The 2022 peak: inflation hit 5.95% y/y in September 2022, driven by rice prices and a subsidised-fuel price adjustment.</p></div></div>`);
  return p;
}
export function afterPrices() { draw("c-cpi", (c) => lineChart(c, YEARS, SERIES.inflation.values, { decimals: 1, color: "#15803d" })); }

export function viewTrade() {
  const p = themePage("Trade", "Trade & external sector",
    "Merchandise exports of $264.7 billion against imports of $233.7 billion in 2024 — a $31.0 billion surplus. Coal, palm oil and iron & steel lead exports; fuels and machinery lead imports.",
    `<div class="grid2">${chartCard("c-exp", "Merchandise exports, 2015–2024 (US$ bn)", "World Bank / BPS")}${chartCard("c-imp", "Merchandise imports, 2015–2024 (US$ bn)", "World Bank / BPS")}</div>
     <div class="card"><h3>Trade balance by year (US$ bn)</h3><table><thead><tr><th>Year</th><th class="num">Exports</th><th class="num">Imports</th><th class="num">Balance</th></tr></thead><tbody>
     ${YEARS.map((y, i) => { const b = +(SERIES.exports.values[i] - SERIES.imports.values[i]).toFixed(1); return `<tr${y === 2024 ? ' class="hl"' : ""}><td>${y}</td><td class="num">${fmt(SERIES.exports.values[i], 1)}</td><td class="num">${fmt(SERIES.imports.values[i], 1)}</td><td class="num ${b >= 0 ? "pos" : "neg"}">${b >= 0 ? "+" : ""}${fmt(b, 1)}</td></tr>`; }).join("")}
     </tbody></table>${srcLine("World Bank WDI / BPS", "2024")}<p class="small">Goods + services tell a slightly different story: exports $311.5 bn, imports $286.2 bn, surplus $25.3 bn (2024).</p></div>`);
  return p;
}
export function afterTrade() {
  draw("c-exp", (c) => barChart(c, YEARS.map(String), SERIES.exports.values, { decimals: 0, highlight: 7 }));
  draw("c-imp", (c) => barChart(c, YEARS.map(String), SERIES.imports.values, { decimals: 0, color: "#b45309", highlight: 9 }));
}

export function viewHealth() {
  const p = themePage("Health", "Health & human development",
    "Life expectancy is 71.3 years (2024) — women 73.4, men 69.2. The UNDP Human Development Index is 0.728 (2023, rank 113 of 193); BPS's own HDI on its 0–100 scale reached 75.90 in 2025.",
    `<div class="grid2">${chartCard("c-life", "Life expectancy at birth, 2015–2024 (years)", "World Bank WDI")}<div class="card"><h3>Health system at a glance</h3>
    <p>Physicians: <strong>0.5 per 1,000 people</strong> · Hospital beds: <strong>1.4 per 1,000</strong></p>
    <p>Health spending: <strong>2.7% of GDP</strong> (2023) — low by regional standards.</p>
    <p>Universal health coverage index: <strong>67 of 100</strong> (2023).</p>
    <p>Maternal mortality: <strong>140 per 100,000 live births</strong> (2023, modelled).</p>
    <div class="note">BPJS Kesehatan, the national health insurer, covers most of the population on paper — but the low physician density and out-of-pocket costs remain the binding constraints.</div></div></div>`);
  return p;
}
export function afterHealth() { draw("c-life", (c) => lineChart(c, YEARS, SERIES.lifeExpectancy.values, { decimals: 1, color: "#7c3aed" })); }

export function viewEducation() {
  const p = themePage("Education", "Education",
    "Adult literacy is 96% and primary enrolment is effectively universal (100.4% gross, 2025) — but learning outcomes lag: PISA 2022 mathematics scored 366 against an OECD average of 472.",
    `<div class="card"><h3>Schooling ladder</h3><table><thead><tr><th>Stage</th><th>Figure</th><th>Year</th><th>Source</th></tr></thead><tbody>
    <tr><td>Adult literacy</td><td><strong>96%</strong></td><td>2020</td><td>World Bank</td></tr>
    <tr><td>Mean years of schooling</td><td><strong>9.1 years</strong></td><td>2020</td><td>World Bank / UNDP</td></tr>
    <tr><td>Expected years of schooling</td><td><strong>≈13.6 years</strong></td><td>2024</td><td>BPS</td></tr>
    <tr><td>Primary enrolment (gross)</td><td><strong>100.4%</strong></td><td>2025</td><td>World Bank</td></tr>
    <tr><td>Pupil–teacher ratio, primary</td><td><strong>20.4</strong></td><td>2024</td><td>World Bank</td></tr>
    <tr><td>Tertiary students</td><td><strong>3,504 per 100,000 people</strong></td><td>2024</td><td>World Bank</td></tr>
    <tr><td>PISA mathematics</td><td><strong>366</strong> (OECD 472)</td><td>2022</td><td>OECD</td></tr>
    <tr><td>PISA reading / science</td><td><strong>359 / 383</strong></td><td>2022</td><td>OECD</td></tr>
    </tbody></table></div>
    <div class="warn">The gap between access and learning is the story: near-universal enrolment, but PISA scores roughly 100 points below the OECD average in all three subjects.</div>`);
  return p;
}

export function viewEnergy() {
  const p = themePage("Energy", "Energy & environment",
    "Electricity reaches 99.9% of the population, but 61% of it comes from coal. Indonesia produced 836 million tonnes of coal in 2024 — the world's third-largest producer and largest exporter — while renewables are 14.7% of the primary energy mix.",
    `<div class="card"><h3>Electricity mix, 2024 (% of generation)</h3>
     <table><thead><tr><th>Source</th><th class="num">Share</th><th></th></tr></thead><tbody>
     ${[["Coal", 61], ["Natural gas", 19], ["Hydro", 7.4], ["Bioenergy", 5.7], ["Other renewables", 4.5], ["Oil", 1.9]].map(([s, v]) => `<tr><td><strong>${s}</strong></td><td class="num">${fmt(v, 1)}%</td><td><div class="bar"><i style="width:${Math.round(v * 1.6)}%"></i></div></td></tr>`).join("")}
     </tbody></table>${srcLine("Ember / Energy Institute Statistical Review", "2024")}</div>
     <div class="card"><h3>Energy transition</h3><p>Renewable capacity: <strong>14.3 GW</strong> (IRENA, end-2024) out of 100.7 GW installed — yet the resource is vast: solar potential 207.8 GW, hydro 75 GW, geothermal 29.5 GW, wind 60.6 GW. The 2025–2034 electricity plan (RUPTL) targets <strong>42.6 GW of new renewable capacity</strong> and net-zero emissions by 2060.</p></div>`);
  return p;
}

export function viewCompare() {
  const sorted = [...ASEAN].sort((a, b) => b.gdp - a.gdp);
  return `<h1>Indonesia vs ASEAN — 2024</h1>
  <p class="lede">Indonesia is the giant of the region: more people than the other five largest ASEAN economies combined, and the biggest GDP — but the second-lowest GDP per person of the six. Click a column header to sort.</p>
  <div class="card"><table id="asean"><thead><tr>
    <th data-k="country">Country</th><th class="num" data-k="pop">Population (m)</th><th class="num" data-k="gdp">GDP (US$ bn)</th><th class="num" data-k="gdppc">GDP per capita (US$)</th><th class="num" data-k="growth">Growth (%)</th><th class="num" data-k="life">Life expectancy</th><th class="num" data-k="unemp">Unemployment* (%)</th>
  </tr></thead><tbody>
  ${sorted.map((r) => `<tr${r.country === "Indonesia" ? ' class="hl"' : ""}><td><strong>${r.country}</strong>${r.country === "Indonesia" ? " ← this site" : ""}</td><td class="num">${fmt(r.pop, 1)}</td><td class="num">${fmt(r.gdp, 1)}</td><td class="num">${fmt(r.gdppc, 0)}</td><td class="num">${fmt(r.growth, 1)}</td><td class="num">${fmt(r.life, 1)}</td><td class="num">${fmt(r.unemp, 1)}</td></tr>`).join("")}
  </tbody></table><p class="src">Source: World Bank WDI, 2024. *Unemployment is the ILO-modelled rate for comparability; Indonesia's official BPS survey rate is 4.91% (see Labour).</p></div>
  <div class="card"><h3>What the comparison shows</h3>
  <p><strong>Scale:</strong> Indonesia's GDP ($1,396 bn) is 2.6× Thailand's and 2.9× Vietnam's. <strong>Income:</strong> at $4,925 per person it sits just above Vietnam ($4,717) and the Philippines ($3,985), far below Malaysia ($11,874) and Singapore ($90,674). <strong>Growth:</strong> Vietnam leads at 7.1%; Indonesia's 5.0% is mid-pack. <strong>Health:</strong> life expectancy 71.3 years is the second-lowest of the six — only the Philippines is lower.</p></div>
  <div class="card"><h3>GDP per capita (US$, 2024)</h3><canvas class="chart tall" id="c-asean"></canvas><p class="src">Source: World Bank WDI, 2024.</p></div>`;
}
export function afterCompare() {
  draw("c-asean", (c) => barChart(c, [...ASEAN].sort((a, b) => b.gdppc - a.gdppc).map((r) => r.country), [...ASEAN].sort((a, b) => b.gdppc - a.gdppc).map((r) => r.gdppc), { decimals: 0, highlight: 4 }));
  const tbl = document.getElementById("asean");
  if (tbl) {
    let dir = 1;
    tbl.querySelectorAll("th").forEach((th) => th.addEventListener("click", () => {
      const k = th.dataset.k; const body = tbl.querySelector("tbody");
      const rows = [...body.querySelectorAll("tr")];
      rows.sort((a, b) => {
        const ia = ASEAN.findIndex((r) => r.country === a.cells[0].textContent.replace(" ← this site", ""));
        const ib = ASEAN.findIndex((r) => r.country === b.cells[0].textContent.replace(" ← this site", ""));
        const va = ASEAN[ia][k], vb = ASEAN[ib][k];
        return (typeof va === "number" ? va - vb : String(va).localeCompare(String(vb))) * dir;
      });
      dir *= -1; rows.forEach((r) => body.appendChild(r));
    }));
  }
}

export function viewExplorer() {
  return `<h1>Indicator explorer — ${INDICATORS.length} indicators</h1>
  <p class="lede">Every indicator on this site in one searchable table. Type to filter; pick a theme; sort by value or year.</p>
  <input class="searchbox" id="q" type="text" placeholder="Search indicators — try “inflation”, “coal”, “school”, “poverty”…" aria-label="Search indicators">
  <div class="chips" id="chips">${["All", ...THEMES].map((t) => `<button class="chip${t === "All" ? " on" : ""}" data-theme="${t}">${t}</button>`).join("")}</div>
  <p class="small" id="count"></p>
  <div class="card"><div id="results"></div></div>
  <p class="small">Tip: each indicator names its source and reference year. Figures marked “est.” are estimates as published by the source.</p>`;
}
export function afterExplorer() {
  const q = document.getElementById("q"), results = document.getElementById("results"), count = document.getElementById("count");
  let theme = "All", sortKey = null, sortDir = 1;
  function render() {
    let list = searchIndicators(q.value);
    if (theme !== "All") list = list.filter((i) => i.theme === theme);
    if (sortKey) list = [...list].sort((a, b) => (a[sortKey] > b[sortKey] ? 1 : -1) * sortDir);
    count.textContent = list.length + " of " + INDICATORS.length + " indicators";
    results.innerHTML = `<table><thead><tr><th data-s="name">Indicator ↕</th><th>Theme</th><th class="num" data-s="num">Value ↕</th><th data-s="year">Year ↕</th><th>Source</th></tr></thead><tbody>${
      list.map((i) => `<tr><td><strong>${esc(i.name)}</strong><br><span class="small">${esc(i.note)}</span></td><td><span class="pill">${esc(i.theme)}</span></td><td class="num"><strong>${esc(i.value)}</strong></td><td>${i.year}</td><td class="small">${esc(i.source)}</td></tr>`).join("") || '<tr><td colspan="5">No indicators match. Try a different word.</td></tr>'
    }</tbody></table>`;
    results.querySelectorAll("th[data-s]").forEach((th) => th.addEventListener("click", () => {
      const k = th.dataset.s; if (sortKey === k) sortDir *= -1; else { sortKey = k; sortDir = 1; } render();
    }));
  }
  q.addEventListener("input", render);
  document.getElementById("chips").addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    theme = b.dataset.theme;
    document.querySelectorAll(".chip").forEach((c) => c.classList.toggle("on", c === b));
    render();
  });
  render();
}

export function viewSources() {
  return `<h1>Sources &amp; methods</h1>
  <p class="lede">Every number on this site comes from a named publisher. This page lists them, and explains the places where reputable sources disagree.</p>
  <div class="card"><h3>Publishers</h3><table><thead><tr><th>Publisher</th><th>What we take from it</th></tr></thead><tbody>
  ${SOURCES.map((s) => `<tr><td><strong>${esc(s.name)}</strong></td><td>${esc(s.what)}</td></tr>`).join("")}
  </tbody></table></div>
  <div class="card"><h3>Where sources disagree — and what we do</h3>
  <p><strong>Unemployment:</strong> BPS (survey) 4.91% vs ILO-modelled 3.2%. We show both, labelled.</p>
  <p><strong>Inflation:</strong> BPS 1.57% vs World Bank CPI 2.18% (2024). Different baskets; we show both.</p>
  <p><strong>Population:</strong> World Bank 283.5m vs BPS mid-year projection 281.6m (2024). Vintage and method differ; we show both.</p>
  <p><strong>HDI:</strong> UNDP 0.728 (0–1 scale, 2023) vs BPS 75.02 (0–100 scale, 2024). Same concept, different scales — never compare the raw numbers.</p>
  <p><strong>Trade:</strong> merchandise (goods only) vs goods + services differ by about $47 bn of exports. We label which one each figure is.</p></div>
  <div class="card"><h3>Methods</h3><p>Figures are copied from the publisher's latest release as of 28 November 2026 and are not re-estimated. Where a publisher labels a figure preliminary or an estimate, we keep that label. Time series run 2015–2024 so the COVID-19 shock (2020) is visible in context. Provincial populations are BPS mid-2024 projections. ASEAN comparisons use the World Bank series for all six countries so the comparison is like-for-like.</p>
  <p class="small">Corrections: if you spot a figure that does not match its named source, it is a transcription error — the source, not this site, is authoritative.</p></div>`;
}

export function viewNotFound() {
  return `<h1>Page not found</h1><p class="lede">That section does not exist. Try the <a href="#/">home page</a> or the <a href="#/explorer">indicator explorer</a>.</p>`;
}
