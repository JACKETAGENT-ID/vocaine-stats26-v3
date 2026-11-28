// Africa Data Atlas — country figures.
// Sources: World Bank World Development Indicators (WDI) and UN World
// Population Prospects 2024. Every figure carries its reference year.
// Population and GDP are for 2023; life expectancy, mobile subscriptions
// and electricity access are for 2022 (the latest WDI year published
// for those series at the time this atlas was compiled).

export const META = {
  atlasName: "Africa Data Atlas",
  coverage: "20 African nations",
  populationYear: 2023,
  gdpYear: 2023,
  socialYear: 2022,
  sources: [
    "World Bank, World Development Indicators (WDI)",
    "United Nations, World Population Prospects 2024",
    "International Monetary Fund, World Economic Outlook (GDP cross-check)",
  ],
  compiled: "November 2026",
};

export const INDICATORS = [
  { key: "population", label: "Population", unit: "people", year: 2023, format: "millions" },
  { key: "gdp", label: "GDP", unit: "US dollars", year: 2023, format: "billions" },
  { key: "gdpPerCapita", label: "GDP per capita", unit: "US dollars", year: 2023, format: "dollars" },
  { key: "lifeExpectancy", label: "Life expectancy at birth", unit: "years", year: 2022, format: "years" },
  { key: "mobileSubs", label: "Mobile subscriptions", unit: "per 100 people", year: 2022, format: "per100" },
  { key: "electricity", label: "Electricity access", unit: "% of population", year: 2022, format: "percent" },
  { key: "area", label: "Land area", unit: "square kilometres", year: 2023, format: "area" },
];

// population: millions (2023). gdp: US$ billions (2023).
// gdpPerCapita: US$ (2023). lifeExpectancy: years (2022).
// mobileSubs: subscriptions per 100 people (2022).
// electricity: % of population with access (2022). area: km^2.
export const COUNTRIES = [
  { code: "NGA", name: "Nigeria", region: "West Africa", capital: "Abuja", population: 223.80, gdp: 362.81, gdpPerCapita: 1621, lifeExpectancy: 52.7, mobileSubs: 100.7, electricity: 59.5, area: 923768 },
  { code: "EGY", name: "Egypt", region: "North Africa", capital: "Cairo", population: 112.72, gdp: 396.33, gdpPerCapita: 3517, lifeExpectancy: 70.7, mobileSubs: 101.7, electricity: 100.0, area: 1010408 },
  { code: "ZAF", name: "South Africa", region: "Southern Africa", capital: "Pretoria", population: 60.41, gdp: 377.78, gdpPerCapita: 6253, lifeExpectancy: 65.4, mobileSubs: 165.8, electricity: 89.2, area: 1221037 },
  { code: "DZA", name: "Algeria", region: "North Africa", capital: "Algiers", population: 45.61, gdp: 247.63, gdpPerCapita: 5430, lifeExpectancy: 76.4, mobileSubs: 114.7, electricity: 99.4, area: 2381741 },
  { code: "ETH", name: "Ethiopia", region: "East Africa", capital: "Addis Ababa", population: 126.53, gdp: 205.13, gdpPerCapita: 1621, lifeExpectancy: 65.0, mobileSubs: 46.9, electricity: 55.0, area: 1104300 },
  { code: "MAR", name: "Morocco", region: "North Africa", capital: "Rabat", population: 37.84, gdp: 141.11, gdpPerCapita: 3729, lifeExpectancy: 74.4, mobileSubs: 133.5, electricity: 100.0, area: 446550 },
  { code: "KEN", name: "Kenya", region: "East Africa", capital: "Nairobi", population: 55.10, gdp: 108.04, gdpPerCapita: 1961, lifeExpectancy: 62.7, mobileSubs: 122.8, electricity: 76.5, area: 580876 },
  { code: "AGO", name: "Angola", region: "Central Africa", capital: "Luanda", population: 35.75, gdp: 84.72, gdpPerCapita: 2370, lifeExpectancy: 61.6, mobileSubs: 57.0, electricity: 44.9, area: 1246700 },
  { code: "GHA", name: "Ghana", region: "West Africa", capital: "Accra", population: 34.12, gdp: 76.37, gdpPerCapita: 2238, lifeExpectancy: 64.1, mobileSubs: 139.9, electricity: 86.5, area: 238533 },
  { code: "CIV", name: "Côte d’Ivoire", region: "West Africa", capital: "Yamoussoukro", population: 28.87, gdp: 78.79, gdpPerCapita: 2730, lifeExpectancy: 59.0, mobileSubs: 157.4, electricity: 75.0, area: 322463 },
  { code: "TZA", name: "Tanzania", region: "East Africa", capital: "Dodoma", population: 65.50, gdp: 79.16, gdpPerCapita: 1209, lifeExpectancy: 66.2, mobileSubs: 85.7, electricity: 43.9, area: 945087 },
  { code: "COD", name: "DR Congo", region: "Central Africa", capital: "Kinshasa", population: 102.26, gdp: 65.88, gdpPerCapita: 644, lifeExpectancy: 61.7, mobileSubs: 43.4, electricity: 20.8, area: 2344858 },
  { code: "SDN", name: "Sudan", region: "North Africa", capital: "Khartoum", population: 48.11, gdp: 34.23, gdpPerCapita: 712, lifeExpectancy: 62.2, mobileSubs: 78.0, electricity: 62.5, area: 1861484 },
  { code: "LBY", name: "Libya", region: "North Africa", capital: "Tripoli", population: 6.88, gdp: 50.49, gdpPerCapita: 7339, lifeExpectancy: 69.3, mobileSubs: 94.4, electricity: 100.0, area: 1759540 },
  { code: "TUN", name: "Tunisia", region: "North Africa", capital: "Tunis", population: 12.24, gdp: 48.53, gdpPerCapita: 3966, lifeExpectancy: 76.5, mobileSubs: 129.1, electricity: 100.0, area: 163610 },
  { code: "UGA", name: "Uganda", region: "East Africa", capital: "Kampala", population: 48.58, gdp: 52.39, gdpPerCapita: 1078, lifeExpectancy: 66.9, mobileSubs: 61.5, electricity: 45.0, area: 241550 },
  { code: "CMR", name: "Cameroon", region: "Central Africa", capital: "Yaoundé", population: 28.65, gdp: 47.95, gdpPerCapita: 1674, lifeExpectancy: 62.4, mobileSubs: 82.0, electricity: 67.4, area: 475442 },
  { code: "ZMB", name: "Zambia", region: "Southern Africa", capital: "Lusaka", population: 20.72, gdp: 29.16, gdpPerCapita: 1408, lifeExpectancy: 66.1, mobileSubs: 100.5, electricity: 46.0, area: 752612 },
  { code: "SEN", name: "Senegal", region: "West Africa", capital: "Dakar", population: 17.76, gdp: 31.00, gdpPerCapita: 1746, lifeExpectancy: 68.7, mobileSubs: 113.6, electricity: 70.0, area: 196722 },
  { code: "RWA", name: "Rwanda", region: "East Africa", capital: "Kigali", population: 14.09, gdp: 13.93, gdpPerCapita: 989, lifeExpectancy: 66.1, mobileSubs: 84.5, electricity: 61.0, area: 26338 },
];

export const REGIONS = ["All regions", "North Africa", "West Africa", "East Africa", "Central Africa", "Southern Africa"];

export function countryByCode(code) {
  return COUNTRIES.find((c) => c.code === code) || null;
}

export function atlasTotals() {
  const totalPop = COUNTRIES.reduce((s, c) => s + c.population, 0);
  const totalGdp = COUNTRIES.reduce((s, c) => s + c.gdp, 0);
  const avgLife = COUNTRIES.reduce((s, c) => s + c.lifeExpectancy, 0) / COUNTRIES.length;
  const avgElec = COUNTRIES.reduce((s, c) => s + c.electricity, 0) / COUNTRIES.length;
  return { totalPop, totalGdp, avgLife, avgElec, count: COUNTRIES.length };
}

export function averageOf(key) {
  return COUNTRIES.reduce((s, c) => s + c[key], 0) / COUNTRIES.length;
}

export function rankOf(code, key) {
  const sorted = [...COUNTRIES].sort((a, b) => b[key] - a[key]);
  return sorted.findIndex((c) => c.code === code) + 1;
}
