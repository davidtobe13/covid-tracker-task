export function formatNumber(n: number): string {
  if (n >= 1_000_000_000) return (n / 1_000_000_000).toFixed(2) + "B";
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1) + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1) + "K";
  return n.toLocaleString();
}

export function formatLargeNumber(n: number): string {
  return new Intl.NumberFormat("en-US").format(n);
}

export function formatDate(ts: number): string {
  return new Date(ts).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function parseChartDate(dateStr: string): Date {
  const parts = dateStr.split("/");
  const month = parseInt(parts[0]) - 1;
  const day = parseInt(parts[1]);
  const year = 2000 + parseInt(parts[2]);
  return new Date(year, month, day);
}

export function sampleArray<T>(arr: T[], targetLength: number): T[] {
  if (arr.length <= targetLength) return arr;
  const step = Math.ceil(arr.length / targetLength);
  return arr.filter((_, i) => i % step === 0);
}
