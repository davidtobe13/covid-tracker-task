"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
  CartesianGrid,
} from "recharts";
import { HistoricalData, ChartDataPoint } from "@/types/covid";
import { useTranslations } from "@/hooks/useTranslations";
import { parseChartDate, sampleArray } from "@/lib/utils";
import { useMemo } from "react";

interface HistoricalChartProps {
  data?: HistoricalData;
  isLoading: boolean;
  isError: boolean;
  onRetry: () => void;
}

function ChartSkeleton() {
  return (
    <div className="bg-card border border-border rounded p-6">
      <div className="skeleton h-4 w-36 rounded mb-1" />
      <div className="skeleton h-3 w-52 rounded mb-6" />
      <div className="skeleton h-64 w-full rounded" />
    </div>
  );
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: Array<{ name: string; value: number; color: string }>;
  label?: string;
}) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="border border-border bg-card px-3 py-2.5 rounded shadow-sm text-xs">
      <p className="text-faint font-mono mb-2">{label}</p>
      {payload.map((entry) => (
        <div key={entry.name} className="flex items-center gap-2 mb-0.5">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: entry.color }} />
          <span className="text-muted">{entry.name}:</span>
          <span className="font-medium text-ink font-mono">
            {(entry.value / 1_000_000).toFixed(1)}M
          </span>
        </div>
      ))}
    </div>
  );
};

export default function HistoricalChart({ data, isLoading, isError, onRetry }: HistoricalChartProps) {
  const { t } = useTranslations();

  const chartData = useMemo<ChartDataPoint[]>(() => {
    if (!data) return [];
    const entries = Object.entries(data.cases)
      .map(([date, cases]) => ({
        date,
        rawDate: parseChartDate(date).getTime(),
        cases,
        deaths: data.deaths?.[date] ?? 0,
        recovered: data.recovered?.[date] ?? 0,
      }))
      .sort((a, b) => a.rawDate - b.rawDate);
    return sampleArray(entries, 60);
  }, [data]);

  if (isLoading) return <ChartSkeleton />;

  if (isError) return (
    <div className="bg-card border border-border rounded p-6 flex flex-col items-center justify-center min-h-[300px] gap-3">
      <p className="text-sm text-muted">{t("dashboard.error")}</p>
      <button onClick={onRetry} className="text-xs text-c-blue hover:underline">{t("dashboard.retry")}</button>
    </div>
  );

  return (
    <div className="bg-card border border-border rounded p-6 animate-fade-up">
      <div className="mb-5 pb-4 border-b border-border">
        <h2 className="text-base font-medium text-ink">{t("charts.historicalTitle")}</h2>
        <p className="text-xs text-muted mt-0.5">{t("charts.historicalSubtitle")}</p>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <LineChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#e0dbd4" strokeDasharray="3 3" vertical={false} />
          <XAxis
            dataKey="date"
            tick={{ fill: "#a8a8a8", fontSize: 10, fontFamily: "var(--font-mono)" }}
            tickLine={false}
            axisLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            tick={{ fill: "#a8a8a8", fontSize: 10, fontFamily: "var(--font-mono)" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`}
            width={36}
          />
          <Tooltip content={<CustomTooltip />} />
          <Legend
            wrapperStyle={{ fontSize: "11px", paddingTop: "12px", fontFamily: "var(--font-body)" }}
            formatter={(value) => <span style={{ color: "#6b6b6b" }}>{value}</span>}
          />
          <Line type="monotone" dataKey="cases" stroke="#1a56db" dot={false} strokeWidth={1.5} name={t("charts.cases")} />
          <Line type="monotone" dataKey="deaths" stroke="#c0392b" dot={false} strokeWidth={1.5} name={t("charts.deaths")} />
          <Line type="monotone" dataKey="recovered" stroke="#1a7a4a" dot={false} strokeWidth={1.5} strokeDasharray="4 3" name={t("charts.recovered")} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
