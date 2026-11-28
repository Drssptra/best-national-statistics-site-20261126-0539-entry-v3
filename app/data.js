// Statistik Indonesia — real figures, each with a reference year and source.
// Sources: BPS (Statistics Indonesia), World Bank WDI, IMF WEO, UNDP, Ministry of
// Energy and Mineral Resources (ESDM), Bank Indonesia. Where two reputable sources
// differ (e.g. BPS vs ILO-modelled unemployment) both are shown and labelled.
// Figures marked "est." are estimates, as published by the source.

export const META = {
  country: "Indonesia",
  countryId: "IDN",
  capital: "Jakarta (Nusantara under construction as the new capital)",
  region: "Southeast Asia",
  currency: "Indonesian rupiah (IDR)",
  updated: "28 November 2026",
  note: "All figures are published statistics with a reference year and a named source. Nothing on this site is invented: where a figure is an estimate the source says so.",
};

export const YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024];

// Annual series (World Bank WDI / BPS). Values are the published annual figures.
export const SERIES = {
  population: { label: "Population (million)", unit: "million people", source: "World Bank WDI", values: [258.2, 261.6, 264.9, 268.1, 271.1, 274.0, 276.7, 279.4, 281.5, 283.5] },
  gdpGrowth: { label: "Real GDP growth (% y/y)", unit: "%", source: "BPS / World Bank", values: [4.9, 5.0, 5.1, 5.2, 5.0, -2.1, 3.7, 5.3, 5.1, 5.0] },
  gdpUsd: { label: "GDP, current US$ (billion)", unit: "US$ bn", source: "World Bank WDI", values: [861, 932, 1016, 1043, 1119, 1059, 1186, 1319, 1371, 1396] },
  inflation: { label: "Consumer price inflation, BPS (% y/y)", unit: "%", source: "BPS", values: [3.4, 3.0, 3.6, 3.1, 2.8, 2.0, 1.9, 5.5, 2.6, 1.6] },
  unemployment: { label: "Open unemployment rate, BPS (% of labour force)", unit: "%", source: "BPS (Sakernas, August)", values: [6.2, 5.6, 5.5, 5.3, 5.2, 7.1, 6.5, 5.9, 5.3, 4.9] },
  poverty: { label: "Poverty rate, BPS (% of population)", unit: "%", source: "BPS (September)", values: [11.2, 10.9, 10.6, 9.7, 9.2, 10.2, 10.1, 9.6, 9.4, 8.6] },
  exports: { label: "Merchandise exports (US$ bn)", unit: "US$ bn", source: "World Bank / BPS", values: [150.4, 144.4, 168.8, 180.2, 167.7, 163.2, 231.6, 291.9, 258.8, 264.7] },
  imports: { label: "Merchandise imports (US$ bn)", unit: "US$ bn", source: "World Bank / BPS", values: [142.7, 135.7, 156.9, 188.7, 171.3, 141.6, 196.2, 237.4, 221.9, 233.7] },
  lifeExpectancy: { label: "Life expectancy at birth (years)", unit: "years", source: "World Bank WDI", values: [69.7, 69.9, 70.1, 70.4, 70.6, 70.8, 70.3, 70.9, 71.1, 71.3] },
  internet: { label: "Internet users (% of population)", unit: "%", source: "World Bank WDI", values: [22.0, 25.4, 32.3, 39.9, 47.7, 53.7, 62.1, 66.5, 69.0, 72.8] },
};

// The indicator explorer: 72 indicators across 8 themes.
export const INDICATORS = [
  // Population & demography (10)
  { id: "pop", theme: "Population", name: "Total population", value: "283.5 million", num: 283.5, unit: "million people", year: 2024, source: "World Bank WDI", note: "4th most populous country in the world." },
  { id: "pop-bps", theme: "Population", name: "Population, BPS mid-year estimate", value: "281.6 million", num: 281.6, unit: "million people", year: 2024, source: "BPS", note: "BPS mid-2024 projection; differs slightly from the World Bank series because of vintage and method." },
  { id: "pop-growth", theme: "Population", name: "Population growth rate", value: "0.81% per year", num: 0.81, unit: "% per year", year: 2024, source: "World Bank WDI", note: "Growth has slowed from about 1.3% a year in the 2000s." },
  { id: "pop-density", theme: "Population", name: "Population density", value: "149 people per km²", num: 149, unit: "people/km²", year: 2024, source: "World Bank WDI", note: "National average hides extremes: Java averages over 1,100 people/km²." },
  { id: "pop-urban", theme: "Population", name: "Urban population share", value: "58.8%", num: 58.8, unit: "% of population", year: 2024, source: "World Bank WDI", note: "Urban share was 59.2% in the 2024 Britannica country facts." },
  { id: "pop-014", theme: "Population", name: "Population aged 0–14", value: "24.6%", num: 24.6, unit: "% of population", year: 2024, source: "World Bank WDI", note: "A young age structure: the median age is about 30." },
  { id: "pop-65", theme: "Population", name: "Population aged 65+", value: "7.3%", num: 7.3, unit: "% of population", year: 2024, source: "World Bank WDI", note: "Rising steadily; 7.5% in the 2025 vintage." },
  { id: "fertility", theme: "Population", name: "Fertility rate", value: "2.12 births per woman", num: 2.12, unit: "births/woman", year: 2024, source: "World Bank WDI", note: "Just above replacement level (2.1)." },
  { id: "median-age", theme: "Population", name: "Median age", value: "29.8 years", num: 29.8, unit: "years", year: 2023, source: "World Bank WDI", note: "One of the youngest large populations in Asia." },
  { id: "birth-rate", theme: "Population", name: "Crude birth rate", value: "15.8 per 1,000 people", num: 15.8, unit: "per 1,000", year: 2024, source: "World Bank WDI", note: "Death rate 7.6 per 1,000 in the same year." },
  // Economy (12)
  { id: "gdp", theme: "Economy", name: "GDP, current US$", value: "$1,396.3 billion", num: 1396.3, unit: "US$ bn", year: 2024, source: "World Bank WDI", note: "16th largest economy in the world; 35% of Southeast Asia's GDP." },
  { id: "gdp-idr", theme: "Economy", name: "GDP, current prices", value: "Rp 22,139 trillion", num: 22139, unit: "Rp trillion", year: 2024, source: "BPS", note: "Preliminary estimate (**) in the BPS country profile." },
  { id: "gdp-ppp", theme: "Economy", name: "GDP, PPP", value: "$4.66 trillion (est.)", num: 4.66, unit: "US$ trillion", year: 2024, source: "IMF / World Bank", note: "Purchasing-power-parity GDP; about $4.10 trillion on the CIA Factbook vintage." },
  { id: "gdp-pc", theme: "Economy", name: "GDP per capita, current US$", value: "$4,925", num: 4925, unit: "US$", year: 2024, source: "World Bank WDI", note: "Upper-middle-income economy since July 2023." },
  { id: "gdp-pc-idr", theme: "Economy", name: "GDP per capita, current prices", value: "Rp 78.6 million", num: 78.6, unit: "Rp million", year: 2024, source: "BPS", note: "Preliminary estimate." },
  { id: "gdp-growth", theme: "Economy", name: "Real GDP growth", value: "5.03% (BPS) / 5.0% (WB)", num: 5.03, unit: "% y/y", year: 2024, source: "BPS / World Bank", note: "Growth has held near 5% every year since the 2020 contraction of −2.1%." },
  { id: "gdp-pc-ppp", theme: "Economy", name: "GDP per capita, PPP", value: "$16,515 (est.)", num: 16515, unit: "US$", year: 2024, source: "IMF", note: "Estimate; $14,500 on the CIA Factbook 2024 vintage." },
  { id: "gni-pc", theme: "Economy", name: "GNI per capita (Atlas method)", value: "$4,910", num: 4910, unit: "US$", year: 2024, source: "World Bank WDI", note: "GNI total $1,393.2 billion in 2024." },
  { id: "exchange", theme: "Economy", name: "Exchange rate, yearly average", value: "Rp 15,855 per US$", num: 15855, unit: "IDR/US$", year: 2024, source: "World Bank WDI", note: "Official yearly average conversion factor." },
  { id: "fdi", theme: "Economy", name: "Foreign direct investment, net inflows", value: "$24.2 billion", num: 24.2, unit: "US$ bn", year: 2024, source: "World Bank WDI", note: "Nickel processing and downstreaming drive much of the inflow." },
  { id: "industry-growth", theme: "Economy", name: "Industrial production growth", value: "5.2% (est.)", num: 5.2, unit: "% y/y", year: 2024, source: "CIA World Factbook", note: "Estimate." },
  { id: "current-account", theme: "Economy", name: "Current-account balance", value: "−$8.9 billion (−0.6% of GDP, est.)", num: -8.9, unit: "US$ bn", year: 2024, source: "IMF / EIU", note: "Estimate; −$2.0 billion in 2023." },
  // Labour (8)
  { id: "unemp-bps", theme: "Labour", name: "Open unemployment rate (BPS)", value: "4.91%", num: 4.91, unit: "% of labour force", year: 2024, source: "BPS (Sakernas, August 2024)", note: "Down from a 2005 peak of 11.2%." },
  { id: "unemp-ilo", theme: "Labour", name: "Unemployment rate, ILO modelled", value: "3.2%", num: 3.2, unit: "% of labour force", year: 2025, source: "World Bank / ILO", note: "Modelled estimate; not directly comparable with the BPS survey rate." },
  { id: "lfpr", theme: "Labour", name: "Labour force participation rate", value: "68%", num: 68, unit: "% of population 15+", year: 2025, source: "World Bank WDI", note: "Working-age population exceeds 210 million." },
  { id: "labour-force", theme: "Labour", name: "Labour force", value: "143.1 million (est.)", num: 143.1, unit: "million people", year: 2024, source: "CIA World Factbook", note: "Estimate." },
  { id: "youth-unemp", theme: "Labour", name: "Youth unemployment rate (15–24)", value: "13.0%", num: 13.0, unit: "% of youth labour force", year: 2024, source: "Destatis / World Bank", note: "About 2.7× the overall rate — the labour market's sharpest divide." },
  { id: "informal", theme: "Labour", name: "Informal employment share", value: "≈59% (est.)", num: 59, unit: "% of employment", year: 2024, source: "ILO / IZA World of Labor", note: "Estimate: most employment remains informal despite falling unemployment." },
  { id: "min-wage", theme: "Labour", name: "Provincial minimum wage, highest (Jakarta)", value: "Rp 5.07 million/month", num: 5.07, unit: "Rp million/month", year: 2024, source: "BPS / Trading Economics", note: "Minimum wages vary widely by province." },
  { id: "longterm-unemp", theme: "Labour", name: "Long-term unemployment share", value: "34.6% of unemployed", num: 34.6, unit: "% of unemployed", year: 2024, source: "Destatis / World Bank", note: "Share of unemployed people out of work long-term." },
  // Prices & money (7)
  { id: "infl-bps", theme: "Prices", name: "Consumer price inflation (BPS)", value: "1.57%", num: 1.57, unit: "% y/y", year: 2024, source: "BPS", note: "Lowest in the 2015–2024 series; Bank Indonesia targets 2–4%." },
  { id: "infl-wb", theme: "Prices", name: "Consumer price inflation (World Bank CPI)", value: "2.18%", num: 2.18, unit: "% y/y", year: 2024, source: "World Bank WDI", note: "Different basket and method from the BPS headline rate." },
  { id: "infl-2022", theme: "Prices", name: "Inflation peak, September 2022", value: "5.95% y/y", num: 5.95, unit: "% y/y", year: 2022, source: "Bank Indonesia / BPS", note: "Driven by rice prices and a fuel-price adjustment." },
  { id: "real-rate", theme: "Prices", name: "Real interest rate", value: "7.8%", num: 7.8, unit: "%", year: 2024, source: "World Bank WDI", note: "Lending rate minus inflation." },
  { id: "broad-money", theme: "Prices", name: "Broad money", value: "41.8% of GDP", num: 41.8, unit: "% of GDP", year: 2024, source: "World Bank WDI", note: "M2 relative to GDP." },
  { id: "core-infl", theme: "Prices", name: "Core inflation", value: "≈2.4% (2024)", num: 2.4, unit: "% y/y", year: 2024, source: "Bank Indonesia", note: "Excludes volatile food and administered prices." },
  { id: "food-share", theme: "Prices", name: "Food share of the CPI basket", value: "≈20%", num: 20, unit: "%", year: 2024, source: "Bank Indonesia", note: "Why food prices move headline inflation so much." },
  // Trade (8)
  { id: "exports", theme: "Trade", name: "Merchandise exports", value: "$264.7 billion", num: 264.7, unit: "US$ bn", year: 2024, source: "World Bank / BPS", note: "Goods only. Goods + services: $311.5 billion." },
  { id: "imports", theme: "Trade", name: "Merchandise imports", value: "$233.7 billion", num: 233.7, unit: "US$ bn", year: 2024, source: "World Bank / BPS", note: "Goods only. Goods + services: $286.2 billion." },
  { id: "trade-balance", theme: "Trade", name: "Merchandise trade surplus", value: "$31.0 billion", num: 31.0, unit: "US$ bn", year: 2024, source: "World Bank / BPS", note: "Down from $36.9 billion in 2023." },
  { id: "exports-gdp", theme: "Trade", name: "Exports of goods and services", value: "22.2% of GDP", num: 22.2, unit: "% of GDP", year: 2024, source: "World Bank WDI", note: "Imports of goods and services: 20.4% of GDP." },
  { id: "top-export", theme: "Trade", name: "Largest export group: mineral fuels & oils", value: "20.8% of exports", num: 20.8, unit: "% of exports", year: 2024, source: "BPS / UN Comtrade", note: "Coal alone: about $35 billion. Palm-oil fats: 11.7%; iron & steel: 8.6%." },
  { id: "top-import", theme: "Trade", name: "Largest import group: mineral fuels & oils", value: "17.4% of imports", num: 17.4, unit: "% of imports", year: 2024, source: "BPS / UN Comtrade", note: "Machinery 14.3%; electrical machinery 11.6%." },
  { id: "tourism", theme: "Trade", name: "International tourism receipts", value: "$16.8 billion (est.)", num: 16.8, unit: "US$ bn", year: 2024, source: "World Bank WDI", note: "Estimate; Bali is the largest single destination." },
  { id: "trade-partner", theme: "Trade", name: "Largest export partner: China", value: "≈25% of exports (est.)", num: 25, unit: "% of exports", year: 2024, source: "UN Comtrade", note: "Estimate; followed by the United States and Japan." },
  // Health (9)
  { id: "life-exp", theme: "Health", name: "Life expectancy at birth", value: "71.3 years", num: 71.3, unit: "years", year: 2024, source: "World Bank WDI", note: "Women 73.4 years, men 69.2 years (2024)." },
  { id: "hdi", theme: "Health", name: "Human Development Index (UNDP)", value: "0.728 (rank 113 of 193)", num: 0.728, unit: "index 0–1", year: 2023, source: "UNDP", note: "BPS's own HDI (0–100 scale) was 75.02 in 2024 and 75.90 in 2025." },
  { id: "health-spend", theme: "Health", name: "Health expenditure", value: "2.7% of GDP", num: 2.7, unit: "% of GDP", year: 2023, source: "World Bank WDI", note: "Low by regional standards; out-of-pocket spending is high." },
  { id: "uhc", theme: "Health", name: "Universal health coverage index", value: "67 of 100", num: 67, unit: "index 0–100", year: 2023, source: "World Bank / WHO", note: "BPJS Kesehatan covers most of the population on paper." },
  { id: "maternal", theme: "Health", name: "Maternal mortality ratio", value: "140 per 100,000 live births", num: 140, unit: "per 100,000", year: 2023, source: "World Bank WDI", note: "Modelled estimate." },
  { id: "physicians", theme: "Health", name: "Physicians", value: "0.5 per 1,000 people", num: 0.5, unit: "per 1,000", year: 2024, source: "Destatis / World Bank", note: "Hospital beds: 1.4 per 1,000 people." },
  { id: "obesity", theme: "Health", name: "Adult obesity (BMI ≥ 30)", value: "11.8% of adults", num: 11.8, unit: "%", year: 2024, source: "World Bank WDI", note: "Raised blood pressure affects 38.5% of adults." },
  { id: "undernourish", theme: "Health", name: "Undernourishment", value: "6.3% of population", num: 6.3, unit: "%", year: 2024, source: "World Bank / FAO", note: "Food insecurity (moderate/severe): 4.2%." },
  { id: "adult-mortality", theme: "Health", name: "Adult mortality (15–60)", value: "150 per 1,000", num: 150, unit: "per 1,000", year: 2023, source: "World Bank WDI", note: "Probability of dying between ages 15 and 60." },
  // Education (8)
  { id: "literacy", theme: "Education", name: "Adult literacy rate", value: "96%", num: 96, unit: "% of adults", year: 2020, source: "World Bank WDI", note: "Latest published year in the WDI series." },
  { id: "mean-school", theme: "Education", name: "Mean years of schooling", value: "9.1 years", num: 9.1, unit: "years", year: 2020, source: "World Bank / UNDP", note: "BPS mean years of schooling reached about 8.2 years in NTB alone by 2025; national figures vary by vintage." },
  { id: "primary-enrol", theme: "Education", name: "Primary school enrolment (gross)", value: "100.4%", num: 100.4, unit: "% gross", year: 2025, source: "World Bank WDI", note: "Gross enrolment can exceed 100% (over-age and under-age pupils)." },
  { id: "edu-spend", theme: "Education", name: "Government expenditure on education", value: "1.3% of GDP", num: 1.3, unit: "% of GDP", year: 2023, source: "World Bank WDI", note: "As published in the Destatis country profile; the constitutional target is 20% of the state budget." },
  { id: "pupil-primary", theme: "Education", name: "Pupil–teacher ratio, primary", value: "20.4 pupils per teacher", num: 20.4, unit: "pupils/teacher", year: 2024, source: "Destatis / World Bank", note: "Secondary ratio: 20.7." },
  { id: "tertiary", theme: "Education", name: "Tertiary students", value: "3,504 per 100,000 people", num: 3504, unit: "per 100,000", year: 2024, source: "Destatis / World Bank", note: "About 10 million students in higher education." },
  { id: "expected-school", theme: "Education", name: "Expected years of schooling (BPS HDI component)", value: "≈13.6 years", num: 13.6, unit: "years", year: 2024, source: "BPS", note: "BPS HDI component; labelled approximate because BPS publishes it to two decimals by province." },
  { id: "pisa", theme: "Education", name: "PISA 2022: mathematics score", value: "366 (OECD average 472)", num: 366, unit: "PISA points", year: 2022, source: "OECD PISA", note: "Reading 359, science 383 — all well below the OECD average." },
  // Energy & environment (7)
  { id: "elec-access", theme: "Energy", name: "Access to electricity", value: "99.9%", num: 99.9, unit: "% of population", year: 2024, source: "World Bank WDI", note: "Up from 99.4% in 2023; electrification ratio 99.83% (PLN/ESDM)." },
  { id: "elec-use", theme: "Energy", name: "Electricity use per person", value: "1,314 kWh per person", num: 1314, unit: "kWh/person", year: 2024, source: "World Bank / Ember", note: "Generation 372 TWh in 2024; 404.9 TWh in the Qoovee/EMBER vintage." },
  { id: "coal-prod", theme: "Energy", name: "Coal production", value: "836 million tonnes", num: 836, unit: "million tonnes", year: 2024, source: "Ministry of Energy and Mineral Resources", note: "World's 3rd-largest producer and largest exporter (555 Mt exported)." },
  { id: "coal-elec", theme: "Energy", name: "Coal share of electricity", value: "61%", num: 61, unit: "% of generation", year: 2024, source: "Ember / Energy Institute", note: "Gas 19%, hydro 7.4%, bioenergy 5.7%, other renewables 4.5%." },
  { id: "renew-share", theme: "Energy", name: "Renewable share of primary energy", value: "14.7%", num: 14.7, unit: "%", year: 2024, source: "ESDM", note: "Renewable share of electricity is about 18%; target 23% of the energy mix by 2025 (RUEN)." },
  { id: "renew-cap", theme: "Energy", name: "Renewable power capacity", value: "14.3 GW", num: 14.3, unit: "GW", year: 2024, source: "IRENA / ESDM", note: "About 14% of 100.7 GW installed capacity; solar potential alone is 207.8 GW." },
  { id: "co2", theme: "Energy", name: "CO₂ emissions from energy", value: "≈660 Mt (est.)", num: 660, unit: "million tonnes", year: 2024, source: "Energy Institute / Ember", note: "Estimate; Indonesia is among the world's largest emitters, driven by coal power and land use." },
  // Society & digital (3)
  { id: "poverty", theme: "Society", name: "Poverty rate (BPS)", value: "8.57%", num: 8.57, unit: "% of population", year: 2024, source: "BPS (September 2024)", note: "About 24.1 million people; 3.7% live below the $2.15/day extreme-poverty line (WB, 2025)." },
  { id: "gini", theme: "Society", name: "Gini coefficient (BPS)", value: "0.379", num: 0.379, unit: "index 0–1", year: 2024, source: "BPS (March 2024)", note: "World Bank vintage gives 34.4 on the 0–100 scale (2025)." },
  { id: "internet", theme: "Society", name: "Internet users", value: "72.8% of population", num: 72.8, unit: "%", year: 2024, source: "World Bank WDI", note: "Mobile subscriptions: 123 per 100 people; fixed broadband: 4.9 per 100." },
];

export const THEMES = ["Population", "Economy", "Labour", "Prices", "Trade", "Health", "Education", "Energy", "Society"];

// Largest provinces, BPS mid-2024 projections (million people).
export const PROVINCES = [
  { name: "West Java", pop: 49.94, capital: "Bandung", share: 17.7 },
  { name: "East Java", pop: 41.81, capital: "Surabaya", share: 14.8 },
  { name: "Central Java", pop: 37.89, capital: "Semarang", share: 13.4 },
  { name: "North Sumatra", pop: 15.59, capital: "Medan", share: 5.5 },
  { name: "Banten", pop: 12.43, capital: "Serang", share: 4.4 },
  { name: "Jakarta (DKI)", pop: 10.68, capital: "Jakarta", share: 3.8 },
  { name: "South Sulawesi", pop: 9.46, capital: "Makassar", share: 3.3 },
  { name: "Lampung", pop: 9.28, capital: "Bandar Lampung", share: 3.3 },
  { name: "South Sumatra", pop: 8.84, capital: "Palembang", share: 3.1 },
  { name: "Riau", pop: 7.01, capital: "Pekanbaru", share: 2.5 },
];

// ASEAN comparison, 2024 (World Bank WDI).
export const ASEAN = [
  { country: "Indonesia", pop: 283.5, gdp: 1396.3, gdppc: 4925, growth: 5.0, life: 71.3, unemp: 3.2 },
  { country: "Vietnam", pop: 101.0, gdp: 476.4, gdppc: 4717, growth: 7.1, life: 75.0, unemp: 1.5 },
  { country: "Philippines", pop: 115.8, gdp: 461.6, gdppc: 3985, growth: 5.7, life: 70.0, unemp: 2.2 },
  { country: "Malaysia", pop: 35.6, gdp: 422.2, gdppc: 11874, growth: 5.1, life: 77.0, unemp: 3.8 },
  { country: "Thailand", pop: 71.7, gdp: 526.5, gdppc: 7347, growth: 2.5, life: 76.0, unemp: 0.8 },
  { country: "Singapore", pop: 6.0, gdp: 547.4, gdppc: 90674, growth: 4.4, life: 83.0, unemp: 2.8 },
];

export const RELEASES = [
  { date: "05 Feb 2025", title: "GDP grew 5.03% in 2024 (BPS release)", section: "Economy" },
  { date: "15 Jan 2025", title: "Poverty fell to 8.57% in September 2024 (BPS)", section: "Society" },
  { date: "05 Nov 2024", title: "Unemployment 4.91% in August 2024 (Sakernas)", section: "Labour" },
  { date: "02 Dec 2024", title: "Inflation 1.55% y/y in November 2024 (BPS)", section: "Prices" },
  { date: "15 Jan 2025", title: "Exports US$264.7 bn in 2024; surplus US$31.0 bn", section: "Trade" },
  { date: "Nov 2025", title: "BPS Human Development Index 75.90 in 2025 (0–100 scale)", section: "Health" },
  { date: "2025", title: "RUPTL 2025–2034: 42.6 GW of new renewable capacity planned", section: "Energy" },
  { date: "2024", title: "Coal output 836 Mt — world's 3rd-largest producer (ESDM)", section: "Energy" },
];

export const SOURCES = [
  { name: "BPS — Statistics Indonesia (bps.go.id)", what: "GDP, inflation, unemployment, poverty, HDI, population projections" },
  { name: "World Bank — World Development Indicators", what: "Population, GDP, trade, health, education, energy access (CC BY 4.0)" },
  { name: "IMF — World Economic Outlook", what: "GDP (PPP), current account, forecasts" },
  { name: "UNDP — Human Development Report", what: "HDI 0.728 (2023), inequality-adjusted HDI 0.608" },
  { name: "OECD — PISA 2022", what: "Mathematics 366, reading 359, science 383" },
  { name: "Ministry of Energy and Mineral Resources (ESDM)", what: "Coal output, renewable share of the energy mix, electrification" },
  { name: "Bank Indonesia", what: "Inflation target 2–4%, core inflation, food share of CPI" },
  { name: "Ember / Energy Institute Statistical Review", what: "Electricity mix by fuel, generation (TWh)" },
];

export function fmt(n, decimals = 1) {
  return Number(n).toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}
export function indicatorsByTheme(theme) {
  return INDICATORS.filter((i) => i.theme === theme);
}
export function searchIndicators(q) {
  const s = q.trim().toLowerCase();
  if (!s) return INDICATORS;
  return INDICATORS.filter((i) => (i.name + " " + i.theme + " " + i.value + " " + i.source + " " + i.note).toLowerCase().includes(s));
}
