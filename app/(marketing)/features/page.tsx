import { PageSection } from "@/components/PageSection";

const coreFeatures = [
  {
    title: "Phase 2 · Account Creation",
    bullets: [
      "Email and OTP verification",
      "Company KYC with GSTIN, PAN, CIN",
      "Bank verification, role-based invites, opening balance import"
    ]
  },
  {
    title: "Phase 3 · Intelligent Dashboard",
    bullets: [
      "Receivables & payables snapshot",
      "Pending PaySure transactions and quick alerts",
      "Launchers for invoices, payments, expenses"
    ]
  },
  {
    title: "Phase 4 · Voucher Engine",
    bullets: [
      "Sales, Purchase, Payment, Receipt, Contra, Journal",
      "Credit/Debit notes with automatic adjustment",
      "Reversing journals and GST-aware line items"
    ]
  }
];

const paysureLayers = [
  {
    title: "Phase 8 · Payroll & HR",
    description: "Manage employees, attendance, salary processing, payslips, and bank payouts with compliant ledger postings."
  },
  {
    title: "Phase 10 · Payment & Reconciliation",
    description: "Handle Stripe/Razorpay gateways and offline NEFT/cheque flows with auto-suggested statement matches."
  },
  {
    title: "Phase 12 · Inventory & Orders",
    description: "SKU-level accounting, material in/out, manufacturing journals, and full sales/purchase order life cycles."
  },
  {
    title: "Phase 14 · Platform Admin",
    description: "360° visibility into active companies, escalations, legal partner SLAs, fraud alerts, and KYC verifications."
  }
];

const extras = [
  {
    phase: "Phase 17",
    title: "Developer-first APIs",
    points: [
      "REST + Webhook events for invoices, payments, disputes",
      "Swagger & Postman collections, granular scopes",
      "Sandbox with synthetic data and webhook inspector"
    ]
  },
  {
    phase: "Phase 18",
    title: "Enterprise Compliance",
    points: [
      "Multi-company, multi-branch, multi-currency",
      "Maker-checker approvals, SOC2 / ISO mapping",
      "Geo-segmented backups and failover infrastructure"
    ]
  }
];

export default function FeaturesPage() {
  return (
    <div>
      <section className="bg-gradient-to-r from-brand-50 via-white to-brand-50 py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-600">Product walkthrough</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-900 md:text-5xl">
            A single operating system for finance, payments, legal, and compliance.
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            PaySure is built in deliberate phases so you can launch quickly and keep unlocking automation—from marketing site to enterprise controls.
          </p>
        </div>
      </section>

      <PageSection
        eyebrow="Accounting core"
        title="Phase 1 — 7: From onboarding to ledger automation"
        description="Every workflow mirrors Indian GAAP and GST requirements."
      >
        <div className="grid gap-6 md:grid-cols-3">
          {coreFeatures.map(block => (
            <div key={block.title} className="rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm">
              <h3 className="text-lg font-semibold text-slate-900">{block.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {block.bullets.map(item => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-brand-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection
        eyebrow="PaySure moat"
        title="Phase 8 — 16: Monopoly layers on top of the accounting engine"
        description="Built-in payment guarantees, legal escalations, inventory logistics, payroll, analytics, and AI nudges keep you ahead."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {paysureLayers.map(layer => (
            <div key={layer.title} className="h-full rounded-3xl border border-slate-200 bg-white p-8">
              <h3 className="text-xl font-semibold text-slate-900">{layer.title}</h3>
              <p className="mt-4 text-sm leading-6 text-slate-600">{layer.description}</p>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection
        eyebrow="Beyond the basics"
        title="Developer, automation, and compliance layers"
        description="Unlock programmable finance and enterprise governance without leaving PaySure."
      >
        <div className="grid gap-6 md:grid-cols-2">
          {extras.map(extra => (
            <div key={extra.title} className="rounded-3xl border border-slate-200 bg-white p-8">
              <span className="text-xs font-semibold uppercase tracking-widest text-brand-600">{extra.phase}</span>
              <h3 className="mt-2 text-xl font-semibold text-slate-900">{extra.title}</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {extra.points.map(point => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-brand-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </PageSection>

      <section id="security" className="pb-20">
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 px-8 py-16 text-white">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-200">Phase 21 · Security</p>
          <h2 className="mt-4 text-3xl font-semibold">Secure by design</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {["2FA & Device Control", "RBAC with granular scopes", "Audit logs & immutable trails"].map(item => (
              <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm text-brand-50/80">{item}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-brand-50/70">
            Add IP whitelists for enterprise users, encrypt PAN/bank data, manage secure API keys, and monitor every activity with detailed audit trails.
          </p>
        </div>
      </section>
    </div>
  );
}
