"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
} from "recharts";
import { VaccineCoverage, VaccineChartPoint } from "@/types/covid";
import { useTranslations } from "@/hooks/useTranslations";
import { useMemo } from "react";

interface VaccineChartProps {
  data?: VaccineCoverage[];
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
}: {
  active?: boolean;
  payload?: Array<{ payload: VaccineChartPoint }>;
}) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  return (
    <div className="border border-border bg-card px-3 py-2.5 rounded shadow-sm text-xs">
      <p className="font-medium text-ink mb-1">{d.country}</p>
      <p className="text-muted font-mono">{(d.doses / 1_000_000).toFixed(2)}M doses</p>
    </div>
  );
};

// Stepped blue palette — very deliberate, not random rainbow
const SHADES = [
  "#0a2e6e","#0f3880","#1a4499","#1a56db","#2563eb",
  "#3b82f6","#60a5fa","#93c5fd","#bfdbfe","#dbeafe",
  "#eff6ff","#e0ecff","#c7d7ff","#b0c4ff","#96aeff",
];

export default function VaccineChart({ data, isLoading, isError, onRetry }: VaccineChartProps) {
  const { t } = useTranslations();

  const chartData = useMemo<VaccineChartPoint[]>(() => {
    if (!data) return [];
    return data
      .map((d) => ({ country: d.country, doses: Object.values(d.timeline)[0] ?? 0 }))
      .filter((d) => d.doses > 0)
      .sort((a, b) => b.doses - a.doses)
      .slice(0, 15);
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
        <h2 className="text-base font-medium text-ink">{t("charts.vaccineTitle")}</h2>
        <p className="text-xs text-muted mt-0.5">{t("charts.vaccineSubtitle")}</p>
      </div>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={chartData} margin={{ top: 4, right: 4, left: 0, bottom: 0 }}>
          <CartesianGrid stroke="#e0dbd4" strokeDasharray="3 3" horizontal={false} />
          <XAxis
            dataKey="country"
            tick={{ fill: "#a8a8a8", fontSize: 9, fontFamily: "var(--font-mono)" }}
            tickLine={false}
            axisLine={false}
            angle={-40}
            textAnchor="end"
            height={55}
            interval={0}
          />
          <YAxis
            tick={{ fill: "#a8a8a8", fontSize: 10, fontFamily: "var(--font-mono)" }}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${(v / 1_000_000).toFixed(0)}M`}
            width={36}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "#f5f2ed" }} />
          <Bar dataKey="doses" radius={[2, 2, 0, 0]} maxBarSize={24}>
            {chartData.map((_, index) => (
              <Cell key={`cell-${index}`} fill={SHADES[index % SHADES.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
