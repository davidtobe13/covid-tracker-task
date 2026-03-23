"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchGlobalStats, fetchHistorical, fetchVaccineCoverage } from "@/lib/api";
import AuthGuard from "@/components/dashboard/AuthGuard";
import Navbar from "@/components/dashboard/Navbar";
import StatsGrid from "@/components/dashboard/StatsGrid";
import HistoricalChart from "@/components/charts/HistoricalChart";
import VaccineChart from "@/components/charts/VaccineChart";
import { useTranslations } from "@/hooks/useTranslations";

export default function DashboardPage() {
  const { t } = useTranslations();

  const globalQuery = useQuery({
    queryKey: ["covid", "global"],
    queryFn: fetchGlobalStats,
  });

  const historicalQuery = useQuery({
    queryKey: ["covid", "historical"],
    queryFn: fetchHistorical,
    staleTime: 60 * 60 * 1000,
  });

  const vaccineQuery = useQuery({
    queryKey: ["covid", "vaccine"],
    queryFn: fetchVaccineCoverage,
    staleTime: 60 * 60 * 1000,
  });

  return (
    <AuthGuard>
      <div className="min-h-screen bg-bg">
        <Navbar />

        <main className="mx-auto max-w-7xl px-6 py-10 space-y-10">
          {/* Page header */}
          <div className="animate-fade-up border-b border-border pb-6">
            <h1
              className="text-4xl text-ink mb-1"
              style={{ fontFamily: "var(--font-display)", fontWeight: 300, fontStyle: "italic" }}
            >
              {t("dashboard.title")}
            </h1>
            <p className="text-sm text-muted">{t("dashboard.subtitle")}</p>
          </div>

          {/* Stats */}
          <StatsGrid data={globalQuery.data} isLoading={globalQuery.isLoading} />

          {/* Charts */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
            <HistoricalChart
              data={historicalQuery.data}
              isLoading={historicalQuery.isLoading}
              isError={historicalQuery.isError}
              onRetry={() => historicalQuery.refetch()}
            />
            <VaccineChart
              data={vaccineQuery.data}
              isLoading={vaccineQuery.isLoading}
              isError={vaccineQuery.isError}
              onRetry={() => vaccineQuery.refetch()}
            />
          </div>

          {/* Footer */}
          <div className="border-t border-border pt-6 pb-4 flex items-center justify-between">
            <p className="text-[11px] text-faint font-mono">
              CovidTrack © {new Date().getFullYear()}
            </p>
          </div>
        </main>
      </div>
    </AuthGuard>
  );
}
