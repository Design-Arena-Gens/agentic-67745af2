import Link from "next/link";

const navItems = [
  { label: "Dashboard", href: "#dashboard" },
  { label: "Accounting", href: "#accounting" },
  { label: "Payments", href: "#payments" },
  { label: "PaySure Deals", href: "#paysure" },
  { label: "Inventory", href: "#inventory" },
  { label: "Orders", href: "#orders" },
  { label: "Payroll", href: "#payroll" },
  { label: "Reports", href: "#reports" },
  { label: "Legal", href: "#legal" },
  { label: "Rewards", href: "#rewards" },
  { label: "Integrations", href: "#integrations" },
  { label: "Settings", href: "#settings" },
  { label: "Admin", href: "#admin" },
  { label: "Automation", href: "#automation" },
  { label: "Year End", href: "#yearend" },
  { label: "Developers", href: "#developer" },
  { label: "Compliance", href: "#compliance" }
];

export default function AppLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="sticky top-0 hidden h-screen w-64 flex-shrink-0 flex-col overflow-y-auto border-r border-slate-200 bg-white px-4 py-6 md:flex">
        <Link href="/" className="flex items-center gap-3 px-2">
          <span className="grid h-8 w-8 place-content-center rounded-xl bg-brand-600 text-sm font-semibold text-white">
            PS
          </span>
          <div>
            <p className="text-sm font-semibold text-slate-900">PaySure</p>
            <p className="text-xs text-slate-500">Operations Hub</p>
          </div>
        </Link>
        <nav className="mt-8 space-y-1 text-sm font-medium text-slate-600">
          {navItems.map(item => (
            <a
              key={item.href}
              href={item.href}
              className="block rounded-xl px-3 py-2 hover:bg-brand-50 hover:text-brand-600"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="mt-auto rounded-2xl bg-brand-50 p-4 text-xs text-brand-700">
          <p className="font-semibold">Need help?</p>
          <p className="mt-1">Access the Support Center or chat with PaySure AI Assistant.</p>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto">
        <div className="border-b border-slate-200 bg-white/80 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-4">
            <div>
              <h1 className="text-xl font-semibold text-slate-900">PaySure Command Center</h1>
              <p className="text-xs text-slate-500">AI-assisted finance, payments, legal, and compliance.</p>
            </div>
            <div className="flex items-center gap-2 text-xs">
              <button className="rounded-full border border-slate-200 px-3 py-2 text-slate-600">Switch company</button>
              <button className="rounded-full bg-brand-600 px-3 py-2 font-semibold text-white">New action</button>
              <div className="flex items-center gap-2 rounded-full border border-slate-200 px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Live
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl space-y-12 px-4 py-10">{children}</div>
      </main>
    </div>
  );
}
