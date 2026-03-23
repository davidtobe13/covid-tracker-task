"use client";

import StatCard from "@/components/ui/StatCard";
import { GlobalStats } from "@/types/covid";
import { useTranslations } from "@/hooks/useTranslations";
import { formatDate } from "@/lib/utils";

interface StatsGridProps {
  data?: GlobalStats;
  isLoading: boolean;
}

function CardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <div
      className="bg-card border border-border p-5 rounded animate-fade-up"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="skeleton h-0.5 w-8 mb-4 rounded-full" />
      <div className="skeleton h-6 w-24 mb-2 rounded" />
      <div className="skeleton h-3 w-16 rounded" />
    </div>
  );
}

export default function StatsGrid({ data, isLoading }: StatsGridProps) {
  const { t } = useTranslations();

  if (isLoading) {
    return (
      <div>
        <div className="skeleton h-3 w-48 mb-4 rounded" />
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
          {Array.from({ length: 10 }).map((_, i) => (
            <CardSkeleton key={i} delay={i * 40} />
          ))}
        </div>
      </div>
    );
  }

  if (!data) return null;

  const cards = [
    { label: t("stats.totalCases"), value: data.cases, accent: "var(--blue)", subLabel: t("stats.todayCases"), subValue: data.todayCases },
    { label: t("stats.totalDeaths"), value: data.deaths, accent: "var(--red)", subLabel: t("stats.todayDeaths"), subValue: data.todayDeaths },
    { label: t("stats.recovered"), value: data.recovered, accent: "var(--green)" },
    { label: t("stats.active"), value: data.active, accent: "var(--amber)" },
    { label: t("stats.critical"), value: data.critical, accent: "var(--purple)" },
    { label: t("stats.tests"), value: data.tests, accent: "var(--slate)", subLabel: "Per million", subValue: `${Math.round(data.testsPerOneMillion).toLocaleString()}` },
    { label: t("stats.countries"), value: data.affectedCountries, accent: "var(--blue)" },
    { label: t("stats.population"), value: data.population, accent: "var(--slate)" },
    { label: t("stats.todayCases"), value: data.todayCases, accent: "var(--amber)" },
    { label: t("stats.todayDeaths"), value: data.todayDeaths, accent: "var(--red)" },
  ];

  return (
    <div>
      <p className="text-[11px] text-faint mb-4 font-mono">
        {t("dashboard.lastUpdated")} — {formatDate(data.updated)}
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
        {cards.map((card, i) => (
          <StatCard key={card.label} {...card} delay={i * 50} />
        ))}
      </div>
    </div>
  );
}
