import { formatCurrency } from "@/lib/utils";

interface StatItem {
  label: string;
  value: number;
  trend?: string;
}

export function StatsGrid({ stats }: { stats: StatItem[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-5">
      {stats.map(stat => (
        <div key={stat.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{stat.label}</p>
          <p className="mt-3 text-2xl font-semibold text-slate-900">{formatCurrency(stat.value)}</p>
          {stat.trend && <p className="mt-1 text-xs text-emerald-600">{stat.trend}</p>}
        </div>
      ))}
    </div>
  );
}
