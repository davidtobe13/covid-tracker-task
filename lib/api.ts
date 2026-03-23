import { GlobalStats, HistoricalData, VaccineCoverage } from "@/types/covid";

const BASE = "https://disease.sh/v3/covid-19";

export async function fetchGlobalStats(): Promise<GlobalStats> {
  const res = await fetch(`${BASE}/all`, { next: { revalidate: 300 } });
  if (!res.ok) throw new Error(`Failed to fetch global stats: ${res.status}`);
  return res.json();
}

export async function fetchHistorical(): Promise<HistoricalData> {
  const res = await fetch(`${BASE}/historical/all?lastdays=all`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`Failed to fetch historical: ${res.status}`);
  return res.json();
}

export async function fetchVaccineCoverage(): Promise<VaccineCoverage[]> {
  const res = await fetch(`${BASE}/vaccine/coverage/countries?lastdays=1`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) throw new Error(`Failed to fetch vaccine: ${res.status}`);
  return res.json();
}
