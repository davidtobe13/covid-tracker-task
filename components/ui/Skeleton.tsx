export function StatCardSkeleton({ delay = 0 }: { delay?: number }) {
  return (
    <div
      className="bg-card border border-border p-5 rounded"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="skeleton h-0.5 w-8 mb-4 rounded-full" />
      <div className="skeleton h-6 w-24 mb-2 rounded" />
      <div className="skeleton h-3 w-16 rounded" />
    </div>
  );
}

export function ChartSkeleton() {
  return (
    <div className="bg-card border border-border rounded p-6">
      <div className="skeleton h-4 w-36 rounded mb-1" />
      <div className="skeleton h-3 w-52 rounded mb-6" />
      <div className="skeleton h-64 w-full rounded" />
    </div>
  );
}
