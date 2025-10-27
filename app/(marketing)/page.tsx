import Link from "next/link";
import { PageSection } from "@/components/PageSection";

const featureHighlights = [
  {
    title: "Full-stack accounting engine",
    description: "Automated ledgers, vouchers, reconciliation, inventory and payroll—built like an on-cloud Tally with collaboration baked in.",
    icon: "📊"
  },
  {
    title: "Payment guarantee you can trust",
    description: "Activate PaySure on any invoice and keep your cashflows predictable with escrow, buyer verification and legal-ready documents.",
    icon: "🛡️"
  },
  {
    title: "Legal escalation in one click",
    description: "Auto-generate notices, onboard legal partners, and track dispute resolutions without leaving the dashboard.",
    icon: "⚖️"
  }
];

const lifecycle = [
  {
    title: "Phase 1 • Digital front door",
    points: ["High-converting marketing site", "Guided signup & onboarding", "Role-based invites"]
  },
  {
    title: "Phase 4 • Tally-grade engine",
    points: ["All voucher types", "Double-entry automation", "Smart GST rules"]
  },
  {
    title: "Phase 8 • Payroll & HR",
    points: ["Attendance import", "Payslip generation", "Bulk bank disbursement"]
  },
  {
    title: "Phase 15 • AI Intelligence",
    points: ["Cashflow forecasting", "Predictive delays", "Tax savings nudges"]
  }
];

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-brand-500/10 blur-3xl" />
        </div>
        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 pb-24 pt-20 text-center md:pt-28">
          <span className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-700">
            Trusted B2B Payments + Smart Accounting
          </span>
          <h1 className="mt-6 text-4xl font-semibold leading-tight text-slate-900 md:text-6xl">
            Everything you need to run,<span className="whitespace-nowrap text-brand-600"> protect,</span> and scale B2B cashflows.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-600 md:text-xl">
            PaySure unifies bookkeeping, payment guarantees, legal recovery, inventory, payroll, and compliance in a single AI-assisted workspace. From onboarding to year-end closure—every workflow is accounted for.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/signup"
              className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-500"
            >
              Launch Your Workspace
            </Link>
            <Link
              href="/features"
              className="rounded-full border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-200 hover:text-brand-600"
            >
              Explore Features
            </Link>
          </div>
        </div>
      </section>

      <PageSection
        eyebrow="Why PaySure"
        title="The only B2B platform that stitches finance, risk, and legal into one motion"
        description="Every module is designed to mirror real-world compliance across Indian businesses while making the experience consumer-grade."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {featureHighlights.map(card => (
            <div key={card.title} className="rounded-2xl border border-slate-200 bg-white p-8 text-left shadow-sm">
              <div className="text-4xl">{card.icon}</div>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">{card.title}</h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">{card.description}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <section className="py-16">
        <div className="mx-auto flex max-w-6xl flex-col gap-10 px-4 md:flex-row md:items-center">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">A playbook for every stage of your finance journey</h2>
            <p className="mt-4 text-lg text-slate-600">
              From the moment a prospect visits your website to the day you lock the financial year, PaySure orchestrates the entire lifecycle. Automations ensure every debit has a credit, every collection stays protected, and every escalation is tracked.
            </p>
            <Link href="/app" className="mt-6 inline-flex items-center text-sm font-semibold text-brand-600">
              See the in-app experience →
            </Link>
          </div>
          <div className="grid flex-1 gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-md md:grid-cols-2">
            {lifecycle.map(stage => (
              <div key={stage.title} className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-brand-600">{stage.title}</h3>
                <ul className="mt-4 space-y-2 text-sm text-slate-600">
                  {stage.points.map(point => (
                    <li key={point} className="flex items-start gap-2">
                      <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-brand-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <PageSection
        eyebrow="Trusted by finance leaders"
        title="Safeguard every rupee with enterprise-grade security"
        description="2FA login, RBAC, audit trails, encryption, and IP allowlists keep your data safe and regulators satisfied."
      >
        <div className="grid gap-4 md:grid-cols-3">
          {["2FA & RBAC", "Audit Logs", "Data Residency"].map(item => (
            <div key={item} className="rounded-2xl border border-slate-200 bg-white p-6 text-left">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">Security Control</p>
              <h3 className="mt-3 text-lg font-semibold text-slate-900">{item}</h3>
              <p className="mt-2 text-sm text-slate-600">
                PaySure comes with SOC2 guardrails, maker-checker approvals, and encryption for sensitive identifiers like PAN and bank accounts.
              </p>
            </div>
          ))}
        </div>
      </PageSection>

      <section className="pb-24">
        <div className="mx-auto max-w-5xl rounded-3xl bg-gradient-to-r from-brand-600 via-brand-500 to-brand-600 px-8 py-16 text-center text-white">
          <h3 className="text-3xl font-semibold">Bring your finance, payments, legal, and compliance teams together</h3>
          <p className="mt-4 text-base text-brand-50/80">
            Start with marketing pages today, launch AI-assisted accounting in days, and scale to enterprise-grade oversight as you grow.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/signup"
              className="rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-600 shadow-lg shadow-black/20 transition hover:bg-brand-50"
            >
              Create PaySure Account
            </Link>
            <Link
              href="/contact"
              className="rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Talk to Sales
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
