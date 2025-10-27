"use client";

import { FormEvent, useState } from "react";
import { useAppState } from "@/context/app-state";
import { AppSection } from "@/components/app/AppSection";
import { StatsGrid } from "@/components/app/StatsGrid";
import { AlertList } from "@/components/app/AlertList";
import { classNames, formatCurrency, timelineStatusColors } from "@/lib/utils";

type VoucherType =
  | "Sales Invoice"
  | "Purchase Invoice"
  | "Payment"
  | "Receipt"
  | "Contra"
  | "Journal"
  | "Credit Note"
  | "Debit Note"
  | "Reversing Journal";

type IntegrationStatus = "Connected" | "Pending" | "Disconnected";
type YearClosureStatus = "In Progress" | "Locked";
type ComplianceStatus = "Compliant" | "Pending" | "Action Required";

export default function AppDashboardPage() {
  const {
    state,
    addVoucher,
    recordPayment,
    createPaySureDeal,
    addInventoryItem,
    addOrderFlow,
    processPayroll,
    pushReport,
    raiseEscalation,
    assignLegalCase,
    updateRewards,
    connectIntegration,
    addInsight,
    addForecast,
    closeYear,
    addApiKey,
    addWebhook,
    updateCompliance
  } = useAppState();

  const [voucherForm, setVoucherForm] = useState<{
    type: VoucherType;
    reference: string;
    counterparty: string;
    amount: number;
    ledgerImpact: string;
    dueDate: string;
  }>({
    type: "Sales Invoice",
    reference: "INV-210",
    counterparty: "Bright Traders",
    amount: 120000,
    ledgerImpact: "Debtors ↔ Sales",
    dueDate: "2024-10-31"
  });
  const [paymentForm, setPaymentForm] = useState<{
    counterparty: string;
    amount: number;
    mode: string;
    voucher: string;
    type: "Payment" | "Receipt";
  }>({
    counterparty: "Super Metals",
    amount: 95000,
    mode: "NEFT",
    voucher: "BILL-601",
    type: "Payment"
  });
  const [dealForm, setDealForm] = useState({
    buyer: "Nova Retail",
    seller: "Acme Manufacturing",
    amount: 275000,
    guaranteeActive: true,
    document: "Invoice INV-210"
  });
  const [inventoryForm, setInventoryForm] = useState({
    sku: "MTR-883",
    name: "Motor Drive Assembly",
    uom: "Unit",
    hsn: "8501",
    gst: 18,
    quantity: 10,
    reorderLevel: 5,
    valuation: 450000
  });
  const [orderForm, setOrderForm] = useState<{
    type: "Sales" | "Purchase" | "Job Work";
    reference: string;
    customer: string;
    value: number;
    stage: string;
  }>({
    type: "Sales",
    reference: "SO-9921",
    customer: "Nova Retail",
    value: 410000,
    stage: "Invoice Draft"
  });
  const [payrollForm, setPayrollForm] = useState({
    period: "Oct 2024",
    employees: 52,
    gross: 2260000
  });
  const [reportForm, setReportForm] = useState({
    name: "Cash Flow Statement",
    formats: "PDF, Excel"
  });
  const [escalationForm, setEscalationForm] = useState({
    invoiceNumber: "INV-210",
    buyer: "Nova Retail",
    amount: 275000,
    stage: "Reminder Sent"
  });
  const [legalForm, setLegalForm] = useState({
    caseId: "PS-LGL-2451",
    partner: "LexTrust LLP",
    status: "Reviewing",
    nextAction: "Await buyer response"
  });
  const [rewardForm, setRewardForm] = useState({
    description: "On-time payment from Nova Retail",
    delta: 8,
    coinsEarned: 80
  });
  const [integrationForm, setIntegrationForm] = useState<{
    name: string;
    type: string;
    status: IntegrationStatus;
  }>({
    name: "Zoho Books",
    type: "Accounting",
    status: "Connected"
  });
  const [insightForm, setInsightForm] = useState({
    message: "Prepay vendor INV-221 to save ₹18,000 in cash discounts.",
    category: "Savings"
  });
  const [forecastForm, setForecastForm] = useState({
    title: "Working Capital Outlook",
    outlook: "Watch",
    horizon: "Next 60 days"
  });
  const [yearClosureForm, setYearClosureForm] = useState<{
    year: string;
    status: YearClosureStatus;
  }>({
    year: "FY 2024-25",
    status: "In Progress"
  });
  const [apiForm, setApiForm] = useState({
    label: "Integration Sandbox",
    scope: "invoices,payments,disputes"
  });
  const [webhookForm, setWebhookForm] = useState({
    endpoint: "https://example.com/webhooks/paysure",
    event: "paysure.transaction.updated",
    status: "Pending"
  });
  const [complianceForm, setComplianceForm] = useState<{
    name: string;
    status: ComplianceStatus;
  }>({
    name: "ISO 27001",
    status: "Pending"
  });

  const handleVoucherSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    addVoucher({
      type: voucherForm.type,
      reference: voucherForm.reference,
      counterparty: voucherForm.counterparty,
      amount: voucherForm.amount,
      status: "Posted",
      date: new Date().toISOString().slice(0, 10),
      ledgerImpact: voucherForm.ledgerImpact
    });
    setVoucherForm(prev => ({ ...prev, reference: `INV-${Math.floor(Math.random() * 900 + 100)}` }));
  };

  const handlePaymentSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    recordPayment({
      counterparty: paymentForm.counterparty,
      mode: paymentForm.mode,
      amount: paymentForm.amount,
      linkedVoucher: paymentForm.voucher,
      type: paymentForm.type,
      date: new Date().toISOString().slice(0, 10),
      status: "Pending"
    });
  };

  const handleDealSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    createPaySureDeal({
      buyer: dealForm.buyer,
      seller: dealForm.seller,
      amount: dealForm.amount,
      guaranteeActive: dealForm.guaranteeActive,
      status: "Awaiting Buyer",
      documents: [dealForm.document]
    });
  };

  return (
    <div className="space-y-12">
      <AppSection
        id="dashboard"
        title="Unified dashboard"
        description="Phase 3 overview with stats, pending PaySure transactions, recent vouchers, and AI alerts."
      >
        <StatsGrid
          stats={[
            { label: "Receivables", value: state.dashboard.stats.receivables, trend: "↑ 6.5% vs last month" },
            { label: "Payables", value: state.dashboard.stats.payables },
            { label: "Cash", value: state.dashboard.stats.cash },
            { label: "Sales", value: state.dashboard.stats.sales },
            { label: "Profit", value: state.dashboard.stats.profit }
          ]}
        />
        <div className="grid gap-6 md:grid-cols-[2fr,1fr]">
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">PaySure timeline</h3>
            <div className="mt-4 space-y-4">
              {state.dashboard.pendingTransactions.map(transaction => (
                <div key={transaction.id} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <p className="font-semibold text-slate-900">{transaction.buyer}</p>
                    <span className="text-slate-500">→ {transaction.seller}</span>
                    <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
                      {formatCurrency(transaction.amount)}
                    </span>
                    <span className={classNames("rounded-full px-3 py-1 text-xs font-semibold", timelineStatusColors[transaction.status] ?? "bg-slate-200 text-slate-700")}>
                      {transaction.status}
                    </span>
                  </div>
                  <div className="mt-4 grid gap-3 md:grid-cols-3">
                    {transaction.timeline.map(item => (
                      <div key={item.label} className="rounded-xl bg-white p-3 text-xs text-slate-600">
                        <p className="font-semibold text-slate-800">{item.label}</p>
                        <p>{item.date}</p>
                        <p className="mt-1 text-[11px] text-slate-500">{item.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Alerts</h3>
              <AlertList alerts={state.dashboard.alerts} />
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Recent vouchers</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {state.dashboard.recentVouchers.map(voucher => (
                  <li key={voucher.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-900">{voucher.reference}</span>
                      <span className="text-xs text-slate-500">{voucher.date}</span>
                    </div>
                    <p className="text-xs text-slate-500">{voucher.type} · {voucher.counterparty}</p>
                    <p className="mt-1 text-sm font-semibold text-brand-700">{formatCurrency(voucher.amount)}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </AppSection>

      <AppSection
        id="accounting"
        title="Phase 4 · Voucher engine"
        description="Create sales, purchase, payment, receipt, contra, journal, credit/debit notes, and reversing entries."
      >
        <div className="grid gap-6 md:grid-cols-[1.4fr,1fr]">
          <form onSubmit={handleVoucherSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Create voucher</h3>
            <div className="grid gap-3 md:grid-cols-2">
              <label className="text-xs font-semibold text-slate-600">
                Type
                <select
                  className="mt-2 w-full"
                  value={voucherForm.type}
                  onChange={event => setVoucherForm(prev => ({ ...prev, type: event.target.value as VoucherType }))}
                >
                  {["Sales Invoice", "Purchase Invoice", "Payment", "Receipt", "Contra", "Journal", "Credit Note", "Debit Note", "Reversing Journal"].map(option => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Reference
                <input className="mt-2 w-full" value={voucherForm.reference} onChange={event => setVoucherForm(prev => ({ ...prev, reference: event.target.value }))} />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Counterparty
                <input className="mt-2 w-full" value={voucherForm.counterparty} onChange={event => setVoucherForm(prev => ({ ...prev, counterparty: event.target.value }))} />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Amount
                <input
                  className="mt-2 w-full"
                  type="number"
                  value={voucherForm.amount}
                  onChange={event => setVoucherForm(prev => ({ ...prev, amount: Number(event.target.value) }))}
                />
              </label>
            </div>
            <label className="text-xs font-semibold text-slate-600">
              Ledger impact
              <input className="mt-2 w-full" value={voucherForm.ledgerImpact} onChange={event => setVoucherForm(prev => ({ ...prev, ledgerImpact: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Due date / narration
              <input className="mt-2 w-full" value={voucherForm.dueDate} onChange={event => setVoucherForm(prev => ({ ...prev, dueDate: event.target.value }))} />
            </label>
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked />
                Protect with PaySure guarantee
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" defaultChecked />
                Send via email & WhatsApp
              </label>
            </div>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Save voucher
            </button>
          </form>
          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Ledger balances</h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600">
                {state.accounting.ledgers.map(ledger => (
                  <li key={ledger.id} className="flex items-center justify-between">
                    <span>{ledger.name}</span>
                    <span className="font-semibold text-slate-900">{formatCurrency(ledger.balance)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Quick actions</p>
              <ul className="mt-3 space-y-2">
                <li>• Upload CSV opening balances</li>
                <li>• Configure GST tax groups</li>
                <li>• Define approval workflows for vouchers</li>
              </ul>
            </div>
          </div>
        </div>
      </AppSection>

      <AppSection
        id="payments"
        title="Phase 5 & 10 · Payments & reconciliation"
        description="Record receipts, bank payments, gateway settlements, and match with bank statements."
      >
        <div className="grid gap-6 md:grid-cols-[1.3fr,1fr]">
          <form onSubmit={handlePaymentSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Record payment/receipt</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-xs font-semibold text-slate-600">
                Type
                <select
                  className="mt-2 w-full"
                  value={paymentForm.type}
                  onChange={event => setPaymentForm(prev => ({ ...prev, type: event.target.value as "Payment" | "Receipt" }))}
                >
                  <option>Payment</option>
                  <option>Receipt</option>
                </select>
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Counterparty
                <input className="mt-2 w-full" value={paymentForm.counterparty} onChange={event => setPaymentForm(prev => ({ ...prev, counterparty: event.target.value }))} />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Amount
                <input
                  type="number"
                  className="mt-2 w-full"
                  value={paymentForm.amount}
                  onChange={event => setPaymentForm(prev => ({ ...prev, amount: Number(event.target.value) }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Mode
                <select
                  className="mt-2 w-full"
                  value={paymentForm.mode}
                  onChange={event => setPaymentForm(prev => ({ ...prev, mode: event.target.value }))}
                >
                  <option>Bank</option>
                  <option>NEFT</option>
                  <option>Cheque</option>
                  <option>UPI</option>
                  <option>Cash</option>
                </select>
              </label>
            </div>
            <label className="text-xs font-semibold text-slate-600">
              Link voucher / invoice
              <input className="mt-2 w-full" value={paymentForm.voucher} onChange={event => setPaymentForm(prev => ({ ...prev, voucher: event.target.value }))} />
            </label>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Record entry
            </button>
          </form>
          <div className="space-y-4">
            <div className="rounded-3xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Recent activity</h3>
              <ul className="mt-4 space-y-3 text-sm text-slate-600">
                {state.payments.records.slice(0, 4).map(record => (
                  <li key={record.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-900">{record.counterparty}</span>
                      <span className="text-xs text-slate-500">{record.date}</span>
                    </div>
                    <p className="text-xs text-slate-500">{record.type} via {record.mode}</p>
                    <p className="mt-1 text-sm font-semibold text-brand-700">{formatCurrency(record.amount)}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
              <p className="font-semibold text-slate-900">Reconciliation suggestions</p>
              <ul className="mt-2 space-y-2">
                {state.payments.reconciliations.map(rec => (
                  <li key={rec.id}>
                    <span className="font-semibold">{rec.account}</span>
                    <br />
                    <span className="text-xs text-slate-500">{rec.suggestedMatches.join(" · ")}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </AppSection>

      <AppSection
        id="paysure"
        title="Phase 8 — 9 · PaySure guarantee"
        description="Create PaySure deals, monitor payment timelines, automate reminders, and escalate when needed."
      >
        <form onSubmit={handleDealSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">New PaySure deal</h3>
          <div className="grid gap-4 md:grid-cols-3">
            <label className="text-xs font-semibold text-slate-600">
              Buyer
              <input className="mt-2 w-full" value={dealForm.buyer} onChange={event => setDealForm(prev => ({ ...prev, buyer: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Seller
              <input className="mt-2 w-full" value={dealForm.seller} onChange={event => setDealForm(prev => ({ ...prev, seller: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Amount (₹)
              <input
                className="mt-2 w-full"
                type="number"
                value={dealForm.amount}
                onChange={event => setDealForm(prev => ({ ...prev, amount: Number(event.target.value) }))}
              />
            </label>
          </div>
          <label className="text-xs font-semibold text-slate-600">
            Support documents
            <input className="mt-2 w-full" value={dealForm.document} onChange={event => setDealForm(prev => ({ ...prev, document: event.target.value }))} />
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-600">
            <input
              type="checkbox"
              checked={dealForm.guaranteeActive}
              onChange={event => setDealForm(prev => ({ ...prev, guaranteeActive: event.target.checked }))}
            />
            Activate payment guarantee
          </label>
          <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
            Initiate PaySure deal
          </button>
        </form>
      </AppSection>

      <AppSection
        id="inventory"
        title="Phase 12 · Inventory management"
        description="Manage SKUs, materials, manufacturing journals, and stock adjustments."
      >
        <div className="grid gap-6 md:grid-cols-[1.3fr,1fr]">
          <form
            onSubmit={event => {
              event.preventDefault();
              addInventoryItem({
                sku: inventoryForm.sku,
                name: inventoryForm.name,
                uom: inventoryForm.uom,
                hsn: inventoryForm.hsn,
                gst: inventoryForm.gst,
                quantity: inventoryForm.quantity,
                reorderLevel: inventoryForm.reorderLevel,
                valuation: inventoryForm.valuation
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Add inventory item</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-xs font-semibold text-slate-600">
                SKU
                <input className="mt-2 w-full" value={inventoryForm.sku} onChange={event => setInventoryForm(prev => ({ ...prev, sku: event.target.value }))} />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Name
                <input className="mt-2 w-full" value={inventoryForm.name} onChange={event => setInventoryForm(prev => ({ ...prev, name: event.target.value }))} />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                UOM
                <input className="mt-2 w-full" value={inventoryForm.uom} onChange={event => setInventoryForm(prev => ({ ...prev, uom: event.target.value }))} />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                HSN
                <input className="mt-2 w-full" value={inventoryForm.hsn} onChange={event => setInventoryForm(prev => ({ ...prev, hsn: event.target.value }))} />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                GST (%)
                <input
                  className="mt-2 w-full"
                  type="number"
                  value={inventoryForm.gst}
                  onChange={event => setInventoryForm(prev => ({ ...prev, gst: Number(event.target.value) }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Quantity
                <input
                  className="mt-2 w-full"
                  type="number"
                  value={inventoryForm.quantity}
                  onChange={event => setInventoryForm(prev => ({ ...prev, quantity: Number(event.target.value) }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Reorder level
                <input
                  className="mt-2 w-full"
                  type="number"
                  value={inventoryForm.reorderLevel}
                  onChange={event => setInventoryForm(prev => ({ ...prev, reorderLevel: Number(event.target.value) }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Valuation
                <input
                  className="mt-2 w-full"
                  type="number"
                  value={inventoryForm.valuation}
                  onChange={event => setInventoryForm(prev => ({ ...prev, valuation: Number(event.target.value) }))}
                />
              </label>
            </div>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Save item
            </button>
          </form>
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Current stock</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {state.inventory.items.map(item => (
                <li key={item.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{item.name}</span>
                    <span className="text-xs text-slate-500">SKU {item.sku}</span>
                  </div>
                  <p className="text-xs text-slate-500">{item.quantity} {item.uom} · Reorder at {item.reorderLevel}</p>
                  <p className="mt-1 text-sm font-semibold text-brand-700">Valuation {formatCurrency(item.valuation)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AppSection>

      <AppSection
        id="orders"
        title="Phase 13 · Order lifecycle"
        description="Track sales orders → invoices → delivery → payment and purchase orders → GRN → invoice → payment."
      >
        <div className="grid gap-6 md:grid-cols-[1.3fr,1fr]">
          <form
            onSubmit={event => {
              event.preventDefault();
              addOrderFlow({
                type: orderForm.type,
                status: "In Progress",
                reference: orderForm.reference,
                customer: orderForm.customer,
                value: orderForm.value,
                stage: orderForm.stage
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Create order</h3>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-xs font-semibold text-slate-600">
                Type
                <select
                  className="mt-2 w-full"
                  value={orderForm.type}
                  onChange={event => setOrderForm(prev => ({ ...prev, type: event.target.value as "Sales" | "Purchase" | "Job Work" }))}
                >
                  <option>Sales</option>
                  <option>Purchase</option>
                  <option>Job Work</option>
                </select>
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Reference
                <input className="mt-2 w-full" value={orderForm.reference} onChange={event => setOrderForm(prev => ({ ...prev, reference: event.target.value }))} />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Customer / Vendor
                <input className="mt-2 w-full" value={orderForm.customer} onChange={event => setOrderForm(prev => ({ ...prev, customer: event.target.value }))} />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Value
                <input
                  className="mt-2 w-full"
                  type="number"
                  value={orderForm.value}
                  onChange={event => setOrderForm(prev => ({ ...prev, value: Number(event.target.value) }))}
                />
              </label>
            </div>
            <label className="text-xs font-semibold text-slate-600">
              Stage
              <input className="mt-2 w-full" value={orderForm.stage} onChange={event => setOrderForm(prev => ({ ...prev, stage: event.target.value }))} />
            </label>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Add order
            </button>
          </form>
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Order board</h3>
            <ul className="mt-4 space-y-3 text-sm text-slate-600">
              {state.inventory.orders.map(order => (
                <li key={order.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{order.reference}</span>
                    <span className="text-xs text-slate-500">{order.type}</span>
                  </div>
                  <p className="text-xs text-slate-500">{order.customer}</p>
                  <p className="text-xs text-slate-500">Stage: {order.stage}</p>
                  <p className="mt-1 text-sm font-semibold text-brand-700">{formatCurrency(order.value)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AppSection>

      <AppSection
        id="payroll"
        title="Phase 14 · Payroll & HR"
        description="Bring employees, attendance, salaries, and bank payouts into the accounting engine."
      >
        <div className="grid gap-6 md:grid-cols-[1.2fr,1fr]">
          <form
            onSubmit={event => {
              event.preventDefault();
              processPayroll({
                period: payrollForm.period,
                employees: payrollForm.employees,
                gross: payrollForm.gross,
                processedOn: new Date().toISOString().slice(0, 10),
                status: "Draft"
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Process payroll</h3>
            <div className="grid gap-4 md:grid-cols-3">
              <label className="text-xs font-semibold text-slate-600">
                Period
                <input className="mt-2 w-full" value={payrollForm.period} onChange={event => setPayrollForm(prev => ({ ...prev, period: event.target.value }))} />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Employees
                <input
                  className="mt-2 w-full"
                  type="number"
                  value={payrollForm.employees}
                  onChange={event => setPayrollForm(prev => ({ ...prev, employees: Number(event.target.value) }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Gross amount
                <input
                  className="mt-2 w-full"
                  type="number"
                  value={payrollForm.gross}
                  onChange={event => setPayrollForm(prev => ({ ...prev, gross: Number(event.target.value) }))}
                />
              </label>
            </div>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Generate pay run
            </button>
          </form>
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Employees</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {state.payroll.employees.map(employee => (
                <li key={employee.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                  <p className="font-semibold text-slate-900">{employee.name}</p>
                  <p className="text-xs text-slate-500">{employee.bank} · PAN {employee.pan}</p>
                  <p className="mt-1 text-sm font-semibold text-brand-700">{formatCurrency(employee.salary)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AppSection>

      <AppSection
        id="reports"
        title="Phase 15 · Reports & insights"
        description="Generate balance sheet, P&L, trial balance, GST returns, ageing analysis, and AI forecasts."
      >
        <div className="grid gap-6 md:grid-cols-[1.3fr,1fr]">
          <form
            onSubmit={event => {
              event.preventDefault();
              pushReport({
                name: reportForm.name,
                lastGenerated: new Date().toISOString().slice(0, 10),
                format: reportForm.formats.split(",").map(item => item.trim())
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Generate report</h3>
            <label className="text-xs font-semibold text-slate-600">
              Report name
              <input className="mt-2 w-full" value={reportForm.name} onChange={event => setReportForm(prev => ({ ...prev, name: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Export formats
              <input className="mt-2 w-full" value={reportForm.formats} onChange={event => setReportForm(prev => ({ ...prev, formats: event.target.value }))} />
            </label>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Add to reports library
            </button>
          </form>
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Report library</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {state.reports.library.map(report => (
                <li key={report.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                  <p className="font-semibold text-slate-900">{report.name}</p>
                  <p className="text-xs text-slate-500">Last generated {report.lastGenerated}</p>
                  <p className="text-xs text-slate-500">Formats: {report.format.join(", ")}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AppSection>

      <AppSection
        id="legal"
        title="Phase 16 · Legal escalation"
        description="Trigger digital legal notices, assign law firms, and track dispute resolution."
      >
        <div className="grid gap-6 md:grid-cols-2">
          <form
            onSubmit={event => {
              event.preventDefault();
              raiseEscalation({
                invoiceNumber: escalationForm.invoiceNumber,
                buyer: escalationForm.buyer,
                amount: escalationForm.amount,
                stage: escalationForm.stage,
                raisedOn: new Date().toISOString().slice(0, 10),
                documents: ["Invoice", "Reminder Trail"]
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Raise escalation</h3>
            <label className="text-xs font-semibold text-slate-600">
              Invoice number
              <input className="mt-2 w-full" value={escalationForm.invoiceNumber} onChange={event => setEscalationForm(prev => ({ ...prev, invoiceNumber: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Buyer
              <input className="mt-2 w-full" value={escalationForm.buyer} onChange={event => setEscalationForm(prev => ({ ...prev, buyer: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Amount (₹)
              <input
                className="mt-2 w-full"
                type="number"
                value={escalationForm.amount}
                onChange={event => setEscalationForm(prev => ({ ...prev, amount: Number(event.target.value) }))}
              />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Stage
              <input className="mt-2 w-full" value={escalationForm.stage} onChange={event => setEscalationForm(prev => ({ ...prev, stage: event.target.value }))} />
            </label>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Create escalation
            </button>
          </form>
          <form
            onSubmit={event => {
              event.preventDefault();
              assignLegalCase({
                caseId: legalForm.caseId,
                partner: legalForm.partner,
                status: legalForm.status,
                nextAction: legalForm.nextAction,
                updatedOn: new Date().toISOString().slice(0, 10)
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Assign legal partner</h3>
            <label className="text-xs font-semibold text-slate-600">
              Case ID
              <input className="mt-2 w-full" value={legalForm.caseId} onChange={event => setLegalForm(prev => ({ ...prev, caseId: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Partner
              <input className="mt-2 w-full" value={legalForm.partner} onChange={event => setLegalForm(prev => ({ ...prev, partner: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Status
              <input className="mt-2 w-full" value={legalForm.status} onChange={event => setLegalForm(prev => ({ ...prev, status: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Next action
              <input className="mt-2 w-full" value={legalForm.nextAction} onChange={event => setLegalForm(prev => ({ ...prev, nextAction: event.target.value }))} />
            </label>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Log case
            </button>
          </form>
        </div>
      </AppSection>

      <AppSection
        id="rewards"
        title="Phase 18 · PaySure score & coins"
        description="Reward reliable behaviour, penalise disputes, and redeem perks."
      >
        <div className="grid gap-6 md:grid-cols-[1.3fr,1fr]">
          <form
            onSubmit={event => {
              event.preventDefault();
              updateRewards({
                description: rewardForm.description,
                delta: rewardForm.delta,
                coinsEarned: rewardForm.coinsEarned,
                date: new Date().toISOString().slice(0, 10)
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Log reward event</h3>
            <label className="text-xs font-semibold text-slate-600">
              Description
              <input className="mt-2 w-full" value={rewardForm.description} onChange={event => setRewardForm(prev => ({ ...prev, description: event.target.value }))} />
            </label>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="text-xs font-semibold text-slate-600">
                Score delta
                <input
                  className="mt-2 w-full"
                  type="number"
                  value={rewardForm.delta}
                  onChange={event => setRewardForm(prev => ({ ...prev, delta: Number(event.target.value) }))}
                />
              </label>
              <label className="text-xs font-semibold text-slate-600">
                Coins earned
                <input
                  className="mt-2 w-full"
                  type="number"
                  value={rewardForm.coinsEarned}
                  onChange={event => setRewardForm(prev => ({ ...prev, coinsEarned: Number(event.target.value) }))}
                />
              </label>
            </div>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Update score
            </button>
          </form>
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <p className="text-sm font-semibold text-slate-900">Current score</p>
            <p className="mt-4 text-4xl font-semibold text-brand-600">{state.rewards.score}</p>
            <p className="text-xs text-slate-500">PaySure coins: {state.rewards.coins}</p>
            <ul className="mt-4 space-y-2 text-xs text-slate-500">
              {state.rewards.history.map(event => (
                <li key={event.id}>
                  {event.date}: {event.description} ({event.delta > 0 ? "+" : ""}
                  {event.delta})
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AppSection>

      <AppSection
        id="integrations"
        title="Phase 19 · Integrations"
        description="Connect Tally, Zoho, QuickBooks, banking APIs, GST portal, WhatsApp, and developer APIs."
      >
        <div className="grid gap-6 md:grid-cols-[1.3fr,1fr]">
          <form
            onSubmit={event => {
              event.preventDefault();
              connectIntegration({
                name: integrationForm.name,
                type: integrationForm.type,
                status: integrationForm.status,
                lastSync: new Date().toISOString().slice(0, 10)
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Connect app</h3>
            <label className="text-xs font-semibold text-slate-600">
              Name
              <input className="mt-2 w-full" value={integrationForm.name} onChange={event => setIntegrationForm(prev => ({ ...prev, name: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Type
              <input className="mt-2 w-full" value={integrationForm.type} onChange={event => setIntegrationForm(prev => ({ ...prev, type: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Status
              <select
                className="mt-2 w-full"
                value={integrationForm.status}
                onChange={event => setIntegrationForm(prev => ({ ...prev, status: event.target.value as IntegrationStatus }))}
              >
                <option>Connected</option>
                <option>Pending</option>
                <option>Disconnected</option>
              </select>
            </label>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Add integration
            </button>
          </form>
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Connected apps</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {state.integrations.apps.map(app => (
                <li key={app.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-slate-900">{app.name}</span>
                    <span className="text-xs text-slate-500">{app.type}</span>
                  </div>
                  <p className="text-xs text-slate-500">Status: {app.status}</p>
                  {app.lastSync && <p className="text-xs text-slate-500">Last sync {app.lastSync}</p>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AppSection>

      <AppSection
        id="settings"
        title="Phase 20 & 21 · Settings & security"
        description="Manage company info, tax settings, bank accounts, roles, approvals, notifications, backups, subscription, 2FA, RBAC, audit logs, IP whitelists, encrypted secrets."
      >
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <h3 className="text-sm font-semibold text-slate-900">Approval workflows</h3>
            <ul className="mt-3 space-y-2">
              {state.settings.approvalWorkflows.map(workflow => (
                <li key={workflow.id}>
                  <p className="font-semibold text-slate-900">{workflow.name}</p>
                  <p className="text-xs text-slate-500">{workflow.rule}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <h3 className="text-sm font-semibold text-slate-900">Security posture</h3>
            <ul className="mt-3 space-y-2 text-xs text-slate-500">
              <li>Two-factor authentication: {state.settings.rbac.twoFactor ? "Enabled" : "Disabled"}</li>
              <li>IP whitelisting: {state.settings.rbac.ipWhitelisting ? "Active" : "Inactive"}</li>
              <li>Audit events captured: {state.settings.rbac.auditLogEvents}</li>
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <h3 className="text-sm font-semibold text-slate-900">Subscription</h3>
            <p className="mt-3 text-xs text-slate-500">
              Plan: {state.settings.subscription.plan}<br />
              Renews on {state.settings.subscription.renewsOn}<br />
              Payment method: {state.settings.subscription.paymentMethod}
            </p>
          </div>
        </div>
      </AppSection>

      <AppSection
        id="admin"
        title="Phase 22 · PaySure admin"
        description="Monitor platform analytics, fraud detections, partner management, KYC reviews, settlements."
      >
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <h3 className="text-sm font-semibold text-slate-900">Metrics</h3>
            <ul className="mt-3 space-y-2">
              {state.admin.metrics.map(metric => (
                <li key={metric.id}>
                  <p className="font-semibold text-slate-900">{metric.label}</p>
                  <p className="text-xs text-slate-500">{metric.value}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <h3 className="text-sm font-semibold text-slate-900">Fraud alerts</h3>
            <ul className="mt-3 space-y-2">
              {state.admin.fraudAlerts.map(alert => (
                <li key={alert.id}>
                  <p className="font-semibold text-slate-900">{alert.description}</p>
                  <p className="text-xs text-slate-500">Severity: {alert.severity}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
            <h3 className="text-sm font-semibold text-slate-900">Partners & KYC</h3>
            <ul className="mt-3 space-y-2">
              {state.admin.partners.map(partner => (
                <li key={partner.id}>
                  <p className="font-semibold text-slate-900">{partner.name}</p>
                  <p className="text-xs text-slate-500">{partner.type} · Cases {partner.cases}</p>
                </li>
              ))}
              {state.admin.verifications.map(verification => (
                <li key={verification.id}>
                  <p className="font-semibold text-slate-900">{verification.company}</p>
                  <p className="text-xs text-slate-500">{verification.status} · Submitted {verification.submittedOn}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AppSection>

      <AppSection
        id="automation"
        title="Phase 23 · Automation & AI insights"
        description="Run AI-assisted cashflow forecasting, predictive collections, smart tax savings, automated categorisation."
      >
        <div className="grid gap-6 md:grid-cols-[1.3fr,1fr]">
          <form
            onSubmit={event => {
              event.preventDefault();
              addInsight({
                message: insightForm.message,
                category: insightForm.category,
                publishedOn: new Date().toISOString().slice(0, 10)
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Add AI insight</h3>
            <label className="text-xs font-semibold text-slate-600">
              Message
              <input className="mt-2 w-full" value={insightForm.message} onChange={event => setInsightForm(prev => ({ ...prev, message: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Category
              <input className="mt-2 w-full" value={insightForm.category} onChange={event => setInsightForm(prev => ({ ...prev, category: event.target.value }))} />
            </label>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Publish insight
            </button>
          </form>
          <form
            onSubmit={event => {
              event.preventDefault();
              addForecast({
                title: forecastForm.title,
                outlook: forecastForm.outlook,
                horizon: forecastForm.horizon
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Add forecast</h3>
            <label className="text-xs font-semibold text-slate-600">
              Title
              <input className="mt-2 w-full" value={forecastForm.title} onChange={event => setForecastForm(prev => ({ ...prev, title: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Outlook
              <input className="mt-2 w-full" value={forecastForm.outlook} onChange={event => setForecastForm(prev => ({ ...prev, outlook: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Horizon
              <input className="mt-2 w-full" value={forecastForm.horizon} onChange={event => setForecastForm(prev => ({ ...prev, horizon: event.target.value }))} />
            </label>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Add forecast
            </button>
          </form>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Published insights</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            {state.automation.insights.map(insight => (
              <li key={insight.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                <p className="font-semibold text-slate-900">{insight.message}</p>
                <p className="text-xs text-slate-500">{insight.category} · {insight.publishedOn}</p>
              </li>
            ))}
          </ul>
        </div>
      </AppSection>

      <AppSection
        id="yearend"
        title="Phase 24 · Year-end closure"
        description="Lock ledgers, carry forward balances, generate audit reports, export to Tally/Excel, back up to cloud."
      >
        <div className="grid gap-6 md:grid-cols-[1.3fr,1fr]">
          <form
            onSubmit={event => {
              event.preventDefault();
              closeYear({
                year: yearClosureForm.year,
                status: yearClosureForm.status,
                completedOn: yearClosureForm.status === "Locked" ? new Date().toISOString().slice(0, 10) : undefined
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Close financial year</h3>
            <label className="text-xs font-semibold text-slate-600">
              Financial year
              <input className="mt-2 w-full" value={yearClosureForm.year} onChange={event => setYearClosureForm(prev => ({ ...prev, year: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Status
              <select
                className="mt-2 w-full"
                value={yearClosureForm.status}
                onChange={event => setYearClosureForm(prev => ({ ...prev, status: event.target.value as YearClosureStatus }))}
              >
                <option>In Progress</option>
                <option>Locked</option>
              </select>
            </label>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Update closure
            </button>
          </form>
          <div className="rounded-3xl border border-slate-200 bg-white p-6">
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Closures</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {state.yearEnd.closures.map(closure => (
                <li key={closure.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                  <p className="font-semibold text-slate-900">{closure.year}</p>
                  <p className="text-xs text-slate-500">Status: {closure.status}</p>
                  {closure.completedOn && <p className="text-xs text-slate-500">Completed: {closure.completedOn}</p>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </AppSection>

      <AppSection
        id="developer"
        title="Phase 25 · Developer tools"
        description="Provision API keys, manage scopes, configure webhooks, access sandbox documentation."
      >
        <div className="grid gap-6 md:grid-cols-[1.3fr,1fr]">
          <form
            onSubmit={event => {
              event.preventDefault();
              addApiKey({
                label: apiForm.label,
                scope: apiForm.scope.split(",").map(item => item.trim()),
                createdOn: new Date().toISOString().slice(0, 10),
                lastUsed: undefined
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Create API key</h3>
            <label className="text-xs font-semibold text-slate-600">
              Label
              <input className="mt-2 w-full" value={apiForm.label} onChange={event => setApiForm(prev => ({ ...prev, label: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Scope (comma separated)
              <input className="mt-2 w-full" value={apiForm.scope} onChange={event => setApiForm(prev => ({ ...prev, scope: event.target.value }))} />
            </label>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Generate key
            </button>
          </form>
          <form
            onSubmit={event => {
              event.preventDefault();
              addWebhook({
                endpoint: webhookForm.endpoint,
                event: webhookForm.event,
                status: webhookForm.status,
                lastTriggered: new Date().toISOString().slice(0, 10)
              });
            }}
            className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
          >
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Register webhook</h3>
            <label className="text-xs font-semibold text-slate-600">
              Endpoint
              <input className="mt-2 w-full" value={webhookForm.endpoint} onChange={event => setWebhookForm(prev => ({ ...prev, endpoint: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Event
              <input className="mt-2 w-full" value={webhookForm.event} onChange={event => setWebhookForm(prev => ({ ...prev, event: event.target.value }))} />
            </label>
            <label className="text-xs font-semibold text-slate-600">
              Status
              <input className="mt-2 w-full" value={webhookForm.status} onChange={event => setWebhookForm(prev => ({ ...prev, status: event.target.value }))} />
            </label>
            <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
              Add webhook
            </button>
          </form>
        </div>
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">API keys</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            {state.developer.apiKeys.map(key => (
              <li key={key.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                <p className="font-semibold text-slate-900">{key.label}</p>
                <p className="text-xs text-slate-500">Scopes: {key.scope.join(", ")}</p>
                <p className="text-xs text-slate-500">Created {key.createdOn}</p>
              </li>
            ))}
          </ul>
        </div>
      </AppSection>

      <AppSection
        id="compliance"
        title="Phase 26 · Compliance & scale"
        description="Handle multi-company consolidation, multi-currency, SOC2/ISO, data residency, failover, maker-checker approvals."
      >
        <form
          onSubmit={event => {
            event.preventDefault();
            updateCompliance({
              name: complianceForm.name,
              status: complianceForm.status,
              updatedOn: new Date().toISOString().slice(0, 10)
            });
          }}
          className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6"
        >
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Compliance checklist</h3>
          <label className="text-xs font-semibold text-slate-600">
            Control name
            <input className="mt-2 w-full" value={complianceForm.name} onChange={event => setComplianceForm(prev => ({ ...prev, name: event.target.value }))} />
          </label>
          <label className="text-xs font-semibold text-slate-600">
            Status
            <select
              className="mt-2 w-full"
              value={complianceForm.status}
              onChange={event => setComplianceForm(prev => ({ ...prev, status: event.target.value as ComplianceStatus }))}
            >
              <option>Compliant</option>
              <option>Pending</option>
              <option>Action Required</option>
            </select>
          </label>
          <button type="submit" className="rounded-full bg-brand-600 px-5 py-2 text-sm font-semibold text-white">
            Update compliance
          </button>
        </form>
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">Compliance status</h3>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            {state.compliance.checklists.map(check => (
              <li key={check.id} className="rounded-2xl border border-slate-100 bg-slate-50 p-3">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-slate-900">{check.name}</span>
                  <span className="text-xs text-slate-500">{check.updatedOn}</span>
                </div>
                <p className="text-xs text-slate-500">Status: {check.status}</p>
              </li>
            ))}
          </ul>
        </div>
      </AppSection>
    </div>
  );
}
