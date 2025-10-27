interface AlertItem {
  id: string;
  title: string;
  description: string;
  severity: "info" | "warning" | "critical";
}

const severityClasses: Record<AlertItem["severity"], string> = {
  info: "border-slate-200 bg-slate-50 text-slate-700",
  warning: "border-amber-200 bg-amber-50 text-amber-700",
  critical: "border-red-200 bg-red-50 text-red-700"
};

export function AlertList({ alerts }: { alerts: AlertItem[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-2">
      {alerts.map(alert => (
        <div key={alert.id} className={`rounded-2xl border p-4 text-sm shadow-sm ${severityClasses[alert.severity]}`}>
          <p className="font-semibold">{alert.title}</p>
          <p className="mt-1 text-xs opacity-80">{alert.description}</p>
        </div>
      ))}
    </div>
  );
}
