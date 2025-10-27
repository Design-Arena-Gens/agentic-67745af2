"use client";

import { useMemo, useState } from "react";
import { useAppState } from "@/context/app-state";

type StepKey = "account" | "company" | "team" | "balances" | "review";

const stepOrder: StepKey[] = ["account", "company", "team", "balances", "review"];

export default function SignupPage() {
  const { state, updateState } = useAppState();
  const existingCompany = state.onboarding.company;
  const [activeStep, setActiveStep] = useState<StepKey>("account");
  const [form, setForm] = useState({
    email: "finance@acme.in",
    otp: "233411",
    businessName: existingCompany?.businessName ?? "",
    gstin: existingCompany?.gstin ?? "",
    pan: existingCompany?.pan ?? "",
    cin: existingCompany?.cin ?? "",
    type: existingCompany?.type ?? "Both",
    addressLine1: existingCompany?.address.line1 ?? "",
    addressLine2: existingCompany?.address.line2 ?? "",
    city: existingCompany?.address.city ?? "",
    state: existingCompany?.address.state ?? "",
    postalCode: existingCompany?.address.postalCode ?? "",
    bankAccountName: existingCompany?.bank.accountName ?? "",
    bankAccountNumber: existingCompany?.bank.accountNumber ?? "",
    bankIfsc: existingCompany?.bank.ifsc ?? ""
  });

  const [teamMembers, setTeamMembers] = useState(existingCompany?.team ?? []);
  const [balances, setBalances] = useState(existingCompany?.openingBalances ?? [
    { ledger: "Cash", amount: 250000 },
    { ledger: "Bank", amount: 1250000 }
  ]);

  const progress = useMemo(() => {
    const index = stepOrder.indexOf(activeStep) + 1;
    return Math.round((index / stepOrder.length) * 100);
  }, [activeStep]);

  const nextStep = () => {
    const idx = stepOrder.indexOf(activeStep);
    const next = stepOrder[idx + 1];
    if (next) {
      setActiveStep(next);
    }
  };

  const previousStep = () => {
    const idx = stepOrder.indexOf(activeStep);
    const prev = stepOrder[idx - 1];
    if (prev) {
      setActiveStep(prev);
    }
  };

  return (
    <div className="grid gap-10 p-8 md:grid-cols-[320px,1fr] md:p-12">
      <aside className="rounded-2xl bg-slate-900 p-6 text-white">
        <h1 className="text-2xl font-semibold">Create your PaySure workspace</h1>
        <p className="mt-4 text-sm text-brand-50/80">
          Complete onboarding in under 5 minutes. We provision default ledgers, tax rules, and PaySure guarantee templates for you.
        </p>
        <div className="mt-8 space-y-4 text-sm">
          {stepOrder.map(step => (
            <div key={step} className="flex items-center gap-3">
              <span
                className={`grid h-6 w-6 place-content-center rounded-full text-xs font-semibold ${
                  stepOrder.indexOf(step) <= stepOrder.indexOf(activeStep) ? "bg-brand-500" : "bg-white/10"
                }`}
              >
                {stepOrder.indexOf(step) + 1}
              </span>
              <span className={step === activeStep ? "font-semibold" : "text-brand-50/70"}>
                {labelForStep(step)}
              </span>
            </div>
          ))}
        </div>
      </aside>

      <div className="p-2">
        <div className="mb-6 h-2 rounded-full bg-slate-100">
          <div className="h-full rounded-full bg-brand-500 transition-all" style={{ width: `${progress}%` }} />
        </div>

        {activeStep === "account" && (
          <form
            className="space-y-6"
            onSubmit={event => {
              event.preventDefault();
              updateState(prev => ({
                ...prev,
                onboarding: {
                  ...prev.onboarding,
                  accountCreated: true,
                  emailVerified: true
                }
              }));
              nextStep();
            }}
          >
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Step 1 · Account verification</h2>
              <p className="mt-2 text-sm text-slate-600">Verify your work email and set up multi-factor authentication.</p>
            </div>
            <label className="block text-sm font-medium text-slate-700">
              Work Email
              <input
                className="mt-2 w-full"
                type="email"
                required
                value={form.email}
                onChange={event => setForm(prev => ({ ...prev, email: event.target.value }))}
              />
            </label>
            <label className="block text-sm font-medium text-slate-700">
              OTP
              <input
                className="mt-2 w-40"
                required
                value={form.otp}
                onChange={event => setForm(prev => ({ ...prev, otp: event.target.value }))}
              />
            </label>
            <div className="flex items-center justify-between">
              <button type="button" className="text-sm text-slate-500" disabled>
                Back
              </button>
              <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
                Continue to company details
              </button>
            </div>
          </form>
        )}

        {activeStep === "company" && (
          <form
            className="space-y-6"
            onSubmit={event => {
              event.preventDefault();
              nextStep();
            }}
          >
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Step 2 · Company KYC</h2>
              <p className="mt-2 text-sm text-slate-600">We verify GSTIN, PAN, CIN and set up tax defaults automatically.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {[
                { key: "businessName", label: "Business Name" },
                { key: "gstin", label: "GSTIN" },
                { key: "pan", label: "PAN" },
                { key: "cin", label: "CIN" }
              ].map(item => (
                <label key={item.key} className="text-sm font-medium text-slate-700">
                  {item.label}
                  <input
                    required
                    className="mt-2 w-full"
                    value={form[item.key as keyof typeof form] as string}
                    onChange={event => setForm(prev => ({ ...prev, [item.key]: event.target.value }))}
                  />
                </label>
              ))}
              <label className="text-sm font-medium text-slate-700">
                Business Type
                <select
                  className="mt-2 w-full"
                  value={form.type}
                  onChange={event => setForm(prev => ({ ...prev, type: event.target.value as typeof form.type }))}
                >
                  <option>Seller</option>
                  <option>Buyer</option>
                  <option>Both</option>
                </select>
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-sm font-medium text-slate-700">
                Address Line 1
                <input
                  required
                  className="mt-2 w-full"
                  value={form.addressLine1}
                  onChange={event => setForm(prev => ({ ...prev, addressLine1: event.target.value }))}
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Address Line 2
                <input
                  className="mt-2 w-full"
                  value={form.addressLine2}
                  onChange={event => setForm(prev => ({ ...prev, addressLine2: event.target.value }))}
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                City
                <input
                  required
                  className="mt-2 w-full"
                  value={form.city}
                  onChange={event => setForm(prev => ({ ...prev, city: event.target.value }))}
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                State
                <input
                  required
                  className="mt-2 w-full"
                  value={form.state}
                  onChange={event => setForm(prev => ({ ...prev, state: event.target.value }))}
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Postal Code
                <input
                  required
                  className="mt-2 w-full"
                  value={form.postalCode}
                  onChange={event => setForm(prev => ({ ...prev, postalCode: event.target.value }))}
                />
              </label>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <label className="text-sm font-medium text-slate-700">
                Account Name
                <input
                  required
                  className="mt-2 w-full"
                  value={form.bankAccountName}
                  onChange={event => setForm(prev => ({ ...prev, bankAccountName: event.target.value }))}
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                Account Number
                <input
                  required
                  className="mt-2 w-full"
                  value={form.bankAccountNumber}
                  onChange={event => setForm(prev => ({ ...prev, bankAccountNumber: event.target.value }))}
                />
              </label>
              <label className="text-sm font-medium text-slate-700">
                IFSC
                <input
                  required
                  className="mt-2 w-full"
                  value={form.bankIfsc}
                  onChange={event => setForm(prev => ({ ...prev, bankIfsc: event.target.value }))}
                />
              </label>
            </div>
            <div className="flex items-center justify-between">
              <button type="button" className="text-sm text-slate-500" onClick={previousStep}>
                Back
              </button>
              <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
                Save & continue
              </button>
            </div>
          </form>
        )}

        {activeStep === "team" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Step 3 · Invite team members</h2>
              <p className="mt-2 text-sm text-slate-600">Assign roles like Admin, Accountant, Sales to collaborate securely.</p>
            </div>
            <div className="space-y-4">
              {teamMembers.map(member => (
                <div key={member.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
                  <div className="font-semibold">{member.name}</div>
                  <div className="text-slate-500">{member.email}</div>
                  <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">{member.role}</span>
                  <button
                    type="button"
                    className="ml-auto text-xs text-red-500"
                    onClick={() => setTeamMembers(list => list.filter(item => item.id !== member.id))}
                  >
                    Remove
                  </button>
                </div>
              ))}
              <TeamMemberForm
                onAdd={member => setTeamMembers(prev => [...prev, member])}
              />
            </div>
            <div className="flex items-center justify-between">
              <button type="button" className="text-sm text-slate-500" onClick={previousStep}>
                Back
              </button>
              <button
                type="button"
                className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white"
                onClick={nextStep}
              >
                Continue to opening balances
              </button>
            </div>
          </div>
        )}

        {activeStep === "balances" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Step 4 · Import opening balances</h2>
              <p className="mt-2 text-sm text-slate-600">
                Upload CSV from Tally/Excel or enter key ledgers manually. You can add more later inside the app.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white">
              <table className="w-full text-sm text-slate-600">
                <thead className="bg-slate-100 text-left text-xs uppercase tracking-[0.2em] text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Ledger</th>
                    <th className="px-4 py-3">Amount (₹)</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {balances.map((balance, index) => (
                    <tr key={`${balance.ledger}-${index}`} className="border-t border-slate-100">
                      <td className="px-4 py-3 font-medium text-slate-700">{balance.ledger}</td>
                      <td className="px-4 py-3">{balance.amount.toLocaleString("en-IN")}</td>
                      <td className="px-4 py-3 text-right">
                        <button
                          type="button"
                          className="text-xs text-red-500"
                          onClick={() => setBalances(list => list.filter((_, idx) => idx !== index))}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <BalanceForm
              onAdd={entry => setBalances(prev => [...prev, entry])}
            />
            <div className="flex items-center justify-between">
              <button type="button" className="text-sm text-slate-500" onClick={previousStep}>
                Back
              </button>
              <button
                type="button"
                className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white"
                onClick={() => {
                  updateState(prev => ({
                    ...prev,
                    onboarding: {
                      accountCreated: true,
                      emailVerified: true,
                      company: {
                        businessName: form.businessName,
                        gstin: form.gstin,
                        pan: form.pan,
                        cin: form.cin,
                        type: form.type as "Seller" | "Buyer" | "Both",
                        address: {
                          line1: form.addressLine1,
                          line2: form.addressLine2,
                          city: form.city,
                          state: form.state,
                          postalCode: form.postalCode
                        },
                        bank: {
                          accountName: form.bankAccountName,
                          accountNumber: form.bankAccountNumber,
                          ifsc: form.bankIfsc
                        },
                        team: teamMembers,
                        openingBalances: balances
                      }
                    }
                  }));
                  nextStep();
                }}
              >
                Review onboarding
              </button>
            </div>
          </div>
        )}

        {activeStep === "review" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-semibold text-slate-900">Step 5 · Review & launch</h2>
              <p className="mt-2 text-sm text-slate-600">Confirm details below and enter the PaySure dashboard.</p>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <ReviewCard title="Company">
                <dl className="space-y-2 text-sm text-slate-600">
                  <Detail label="Business name" value={form.businessName} />
                  <Detail label="GSTIN" value={form.gstin} />
                  <Detail label="PAN" value={form.pan} />
                  <Detail label="CIN" value={form.cin} />
                  <Detail label="Type" value={form.type} />
                </dl>
              </ReviewCard>
              <ReviewCard title="Address">
                <p className="text-sm text-slate-600">
                  {form.addressLine1}
                  <br />
                  {form.addressLine2}
                  <br />
                  {form.city}, {form.state} — {form.postalCode}
                </p>
              </ReviewCard>
              <ReviewCard title="Bank Account">
                <dl className="space-y-2 text-sm text-slate-600">
                  <Detail label="Account name" value={form.bankAccountName} />
                  <Detail label="Account number" value={`•••• ${form.bankAccountNumber.slice(-4)}`} />
                  <Detail label="IFSC" value={form.bankIfsc} />
                </dl>
              </ReviewCard>
              <ReviewCard title="Team">
                <ul className="space-y-2 text-sm text-slate-600">
                  {teamMembers.map(member => (
                    <li key={member.id}>
                      {member.name} · {member.role}
                    </li>
                  ))}
                </ul>
              </ReviewCard>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Opening Balances</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {balances.map(balance => (
                  <li key={balance.ledger} className="flex items-center justify-between">
                    <span>{balance.ledger}</span>
                    <span>₹ {balance.amount.toLocaleString("en-IN")}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex items-center justify-between">
              <button type="button" className="text-sm text-slate-500" onClick={previousStep}>
                Back
              </button>
              <button
                type="button"
                className="rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:bg-brand-500"
                onClick={() => {
                  window.location.href = "/app";
                }}
              >
                Enter PaySure Dashboard
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function labelForStep(step: StepKey) {
  const map: Record<StepKey, string> = {
    account: "Account",
    company: "Company",
    team: "Team",
    balances: "Opening balances",
    review: "Review"
  };
  return map[step];
}

function TeamMemberForm({ onAdd }: { onAdd: (member: { id: string; name: string; email: string; role: "Admin" | "Accountant" | "Sales" | "Viewer" }) => void }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<"Admin" | "Accountant" | "Sales" | "Viewer">("Accountant");

  return (
    <form
      className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-[1fr,1fr,180px,auto]"
      onSubmit={event => {
        event.preventDefault();
        if (!name || !email) return;
        onAdd({ id: `${Date.now()}`, name, email, role });
        setName("");
        setEmail("");
      }}
    >
      <input className="w-full" placeholder="Name" value={name} onChange={event => setName(event.target.value)} />
      <input className="w-full" placeholder="Email" type="email" value={email} onChange={event => setEmail(event.target.value)} />
      <select value={role} onChange={event => setRole(event.target.value as typeof role)} className="w-full">
        <option>Admin</option>
        <option>Accountant</option>
        <option>Sales</option>
        <option>Viewer</option>
      </select>
      <button type="submit" className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white">
        Add member
      </button>
    </form>
  );
}

function BalanceForm({ onAdd }: { onAdd: (entry: { ledger: string; amount: number }) => void }) {
  const [ledger, setLedger] = useState("Sundry Debtors");
  const [amount, setAmount] = useState("100000");

  return (
    <form
      className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-4 md:grid-cols-[2fr,1fr,auto]"
      onSubmit={event => {
        event.preventDefault();
        onAdd({ ledger, amount: Number(amount) });
        setAmount("0");
      }}
    >
      <input className="w-full" value={ledger} onChange={event => setLedger(event.target.value)} />
      <input className="w-full" value={amount} onChange={event => setAmount(event.target.value)} />
      <button type="submit" className="rounded-full bg-brand-600 px-4 py-2 text-sm font-semibold text-white">
        Add ledger
      </button>
    </form>
  );
}

function ReviewCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6">
      <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">{title}</h3>
      <div className="mt-4">{children}</div>
    </div>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-slate-500">{label}</span>
      <span className="font-medium text-slate-700">{value}</span>
    </div>
  );
}
