export interface GlobalStats {
  updated: number;
  cases: number;
  todayCases: number;
  deaths: number;
  todayDeaths: number;
  recovered: number;
  todayRecovered: number;
  active: number;
  critical: number;
  casesPerOneMillion: number;
  deathsPerOneMillion: number;
  tests: number;
  testsPerOneMillion: number;
  population: number;
  affectedCountries: number;
  activePerOneMillion: number;
  recoveredPerOneMillion: number;
  criticalPerOneMillion: number;
}

export interface HistoricalData {
  cases: Record<string, number>;
  deaths: Record<string, number>;
  recovered: Record<string, number>;
}

export interface VaccineCoverage {
  country: string;
  timeline: Record<string, number>;
}

export interface ChartDataPoint {
  date: string;
  rawDate: number;
  cases: number;
  deaths: number;
  recovered: number;
}

export interface VaccineChartPoint {
  country: string;
  doses: number;
}

export type Locale = "en" | "fr";
