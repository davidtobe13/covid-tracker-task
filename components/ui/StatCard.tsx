"use client";

import { formatNumber } from "@/lib/utils";

interface StatCardProps {
  label: string;
  value: number;
  subLabel?: string;
  subValue?: string | number;
  accent: string; // CSS color value
  delay?: number;
}

export default function StatCard({
  label,
  value,
  subLabel,
  subValue,
  accent,
  delay = 0,
}: StatCardProps) {
  return (
    <div
      className="bg-card border border-border p-5 rounded animate-fade-up hover:border-border-strong transition-colors"
      style={{ animationDelay: `${delay}ms` }}
    >
      {/* Accent bar */}
      <div
        className="h-0.5 w-8 mb-4 rounded-full"
        style={{ backgroundColor: accent }}
      />

      <p
        className="text-2xl font-medium tabular-nums text-ink mb-1"
        style={{ fontFamily: "var(--font-mono)" }}
      >
        {formatNumber(value)}
      </p>

      <p className="text-xs text-muted">{label}</p>

      {subLabel && subValue !== undefined && (
        <p className="mt-3 text-[11px] text-faint">
          {subLabel}:{" "}
          <span className="text-muted">
            {typeof subValue === "number" ? formatNumber(subValue) : subValue}
          </span>
        </p>
      )}
    </div>
  );
}
