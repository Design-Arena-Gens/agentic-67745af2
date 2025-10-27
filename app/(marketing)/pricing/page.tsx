const plans = [
  {
    name: "Basic",
    price: "₹4,999/mo",
    description: "For growing SMBs digitising finance ops",
    highlights: [
      "Up to 3 branches and 25 team members",
      "Full accounting engine with GST",
      "PaySure guarantee on ₹50L monthly volume",
      "WhatsApp reminders and email collections",
      "Core reports + GST filings"
    ]
  },
  {
    name: "Pro",
    price: "₹11,999/mo",
    description: "For mid-market companies running advanced workflows",
    highlighted: true,
    highlights: [
      "Unlimited branches, 100 team members",
      "Workflow approvals & maker-checker",
      "Inventory, job work, payroll, AI insights",
      "PaySure guarantee on ₹2Cr monthly volume",
      "Legal escalation dashboard and partner network"
    ]
  },
  {
    name: "Enterprise",
    price: "Talk to us",
    description: "Custom controls for large conglomerates",
    highlights: [
      "Dedicated VPC & data residency options",
      "Multi-company consolidation, multi-currency",
      "Advanced compliance (SOC2, ISO, RBI)",
      "Fraud monitoring and recovery SLAs",
      "Custom integrations, white-labeled onboarding"
    ]
  }
];

export default function PricingPage() {
  return (
    <div className="bg-gradient-to-b from-white via-slate-50 to-slate-100 pb-20">
      <section className="py-20">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-brand-600">Pricing</p>
          <h1 className="mt-4 text-4xl font-semibold text-slate-900 md:text-5xl">Plans that scale with every PaySure phase.</h1>
          <p className="mt-6 text-lg text-slate-600">
            Start with the essentials and unlock AI automation, legal recovery, and compliance tooling as your finance stack matures.
          </p>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-3">
          {plans.map(plan => (
            <div
              key={plan.name}
              className={`flex h-full flex-col rounded-3xl border ${
                plan.highlighted ? "border-brand-300 bg-white shadow-2xl shadow-brand-500/20" : "border-slate-200 bg-white shadow-lg"
              } p-8`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-semibold text-slate-900">{plan.name}</h2>
                  {plan.highlighted && (
                    <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
                      Most popular
                    </span>
                  )}
                </div>
                <p className="mt-2 text-3xl font-semibold text-slate-900">{plan.price}</p>
                <p className="mt-3 text-sm text-slate-600">{plan.description}</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-600">
                  {plan.highlights.map(feature => (
                    <li key={feature} className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-brand-500" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <button
                type="button"
                className={`mt-8 rounded-full px-5 py-3 text-sm font-semibold transition ${
                  plan.highlighted
                    ? "bg-brand-600 text-white shadow-lg shadow-brand-500/30 hover:bg-brand-500"
                    : "border border-slate-200 text-slate-700 hover:border-brand-200 hover:text-brand-600"
                }`}
              >
                {plan.name === "Enterprise" ? "Talk to Sales" : "Start Free Trial"}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-brand-200 bg-brand-50 px-8 py-16 text-center shadow-brand-500/10">
          <h2 className="text-2xl font-semibold text-brand-800">Compare phases by plan</h2>
          <p className="mt-3 text-sm text-brand-700">
            Basic unlocks Phases 1-7. Pro adds Phases 8-16. Enterprise activates Phases 17-26 with custom compliance and automation.
          </p>
        </div>
      </section>
    </div>
  );
}
