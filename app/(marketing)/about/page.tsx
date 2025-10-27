const milestones = [
  {
    year: "2022",
    title: "Prototype",
    description: "Frustrated CAs and accountants help us prototype a unified accounting + guarantee platform."
  },
  {
    year: "2023",
    title: "Legal + Payments",
    description: "PaySure guarantee launches with embedded escrow, legal partner marketplace, and AI reminders."
  },
  {
    year: "2024",
    title: "Enterprise Ready",
    description: "Maker-checker, compliance automation, and AI forecasting make PaySure enterprise-ready."
  }
];

const values = [
  {
    title: "Trust infrastructure",
    description: "We safeguard every transaction with compliance-first tooling, from GST to legal recovery."
  },
  {
    title: "Designing for humans",
    description: "Finance tools can be beautiful. We obsess over detail so accountants, founders, and legal teams feel empowered."
  },
  {
    title: "Automation with accountability",
    description: "AI suggestions are explainable, controllable, and auditable—never a black box."
  }
];

export default function AboutPage() {
  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-slate-100 pb-20">
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-600">About PaySure</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-900 md:text-5xl">Building the trust layer for B2B commerce</h1>
          <p className="mt-6 text-lg text-slate-600">
            PaySure emerged from conversations with thousands of Indian SMEs facing unreliable payments and fragmented tools. Today, we run the rails for accounting, collections, legal escalation, and compliance in one system.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl px-4">
          <div className="grid gap-8 rounded-3xl border border-slate-200 bg-white p-8 md:grid-cols-3">
            {values.map(value => (
              <div key={value.title} className="rounded-2xl border border-slate-100 bg-slate-50 p-6">
                <h3 className="text-lg font-semibold text-slate-900">{value.title}</h3>
                <p className="mt-3 text-sm text-slate-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-brand-200 bg-white px-8 py-16">
          <h2 className="text-2xl font-semibold text-slate-900">The journey so far</h2>
          <div className="mt-10 space-y-8">
            {milestones.map(milestone => (
              <div key={milestone.year} className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-slate-50 p-6 md:flex-row md:items-center">
                <div className="text-3xl font-semibold text-brand-600 md:w-32">{milestone.year}</div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">{milestone.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{milestone.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-5xl rounded-3xl bg-slate-900 px-8 py-16 text-white">
          <h2 className="text-3xl font-semibold">Backed by experts</h2>
          <p className="mt-4 max-w-3xl text-sm text-brand-50/80">
            PaySure partners with chartered accountants, insolvency professionals, and law firms across India to ensure recoveries are swift and compliant. Our payment gateway partners cover Razorpay, Stripe, and ICICI for direct bank connectivity.
          </p>
        </div>
      </section>
    </div>
  );
}
