"use client";

import React, { createContext, useContext, useMemo, useState } from "react";
import { generateId } from "@/lib/utils";

export type TeamRole = "Admin" | "Accountant" | "Sales" | "Viewer";

export interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: TeamRole;
}

export interface LedgerBalance {
  id: string;
  name: string;
  type: string;
  balance: number;
}

export interface Voucher {
  id: string;
  type:
    | "Sales Invoice"
    | "Purchase Invoice"
    | "Payment"
    | "Receipt"
    | "Contra"
    | "Journal"
    | "Credit Note"
    | "Debit Note"
    | "Reversing Journal";
  reference: string;
  counterparty: string;
  amount: number;
  status: "Draft" | "Posted" | "Paid" | "Overdue";
  date: string;
  ledgerImpact: string;
}

export interface PaySureTransaction {
  id: string;
  buyer: string;
  seller: string;
  amount: number;
  guaranteeActive: boolean;
  status:
    | "Draft"
    | "Awaiting Buyer"
    | "Active"
    | "Paid"
    | "Part Paid"
    | "Escalated"
    | "Resolved";
  timeline: { label: string; date: string; description: string }[];
  documents: string[];
}

export interface PaymentRecord {
  id: string;
  counterparty: string;
  mode: string;
  amount: number;
  linkedVoucher: string;
  type: "Payment" | "Receipt";
  date: string;
  status: "Pending" | "Cleared";
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  uom: string;
  hsn: string;
  gst: number;
  quantity: number;
  reorderLevel: number;
  valuation: number;
}

export interface OrderFlow {
  id: string;
  type: "Sales" | "Purchase" | "Job Work";
  status: string;
  reference: string;
  customer: string;
  value: number;
  stage: string;
}

export interface PayrollRun {
  id: string;
  period: string;
  employees: number;
  gross: number;
  processedOn: string;
  status: "Draft" | "Processed" | "Paid";
}

export interface ReportMeta {
  id: string;
  name: string;
  lastGenerated: string;
  format: string[];
}

export interface Escalation {
  id: string;
  invoiceNumber: string;
  buyer: string;
  amount: number;
  stage: string;
  raisedOn: string;
  documents: string[];
}

export interface LegalCase {
  id: string;
  caseId: string;
  partner: string;
  status: string;
  nextAction: string;
  updatedOn: string;
}

export interface RewardEvent {
  id: string;
  description: string;
  delta: number;
  coinsEarned: number;
  date: string;
}

export interface IntegrationConfig {
  id: string;
  name: string;
  type: string;
  status: "Connected" | "Pending" | "Disconnected";
  lastSync?: string;
}

export interface ApprovalWorkflow {
  id: string;
  name: string;
  rule: string;
  approvers: string[];
}

export interface BackupEntry {
  id: string;
  schedule: string;
  destination: string;
  lastRun: string;
}

export interface AdminMetric {
  id: string;
  label: string;
  value: string;
}

export interface FraudAlert {
  id: string;
  description: string;
  severity: "Low" | "Medium" | "High";
  reportedOn: string;
}

export interface Insight {
  id: string;
  message: string;
  category: string;
  publishedOn: string;
}

export interface Forecast {
  id: string;
  title: string;
  outlook: string;
  horizon: string;
}

export interface YearClosure {
  id: string;
  year: string;
  status: "In Progress" | "Locked";
  completedOn?: string;
}

export interface ApiKey {
  id: string;
  label: string;
  scope: string[];
  createdOn: string;
  lastUsed?: string;
}

export interface WebhookEvent {
  id: string;
  endpoint: string;
  event: string;
  status: string;
  lastTriggered: string;
}

export interface ComplianceChecklist {
  id: string;
  name: string;
  status: "Compliant" | "Pending" | "Action Required";
  updatedOn: string;
}

export interface CompanyProfile {
  businessName: string;
  gstin: string;
  pan: string;
  cin: string;
  type: "Seller" | "Buyer" | "Both";
  address: {
    line1: string;
    line2: string;
    city: string;
    state: string;
    postalCode: string;
  };
  bank: {
    accountName: string;
    accountNumber: string;
    ifsc: string;
  };
  logo?: string;
  team: TeamMember[];
  openingBalances: { ledger: string; amount: number }[];
}

export interface AppState {
  onboarding: {
    accountCreated: boolean;
    emailVerified: boolean;
    company?: CompanyProfile;
  };
  dashboard: {
    stats: {
      receivables: number;
      payables: number;
      cash: number;
      sales: number;
      profit: number;
    };
    alerts: { id: string; title: string; description: string; severity: "info" | "warning" | "critical" }[];
    pendingTransactions: PaySureTransaction[];
    recentVouchers: Voucher[];
  };
  accounting: {
    ledgers: LedgerBalance[];
    vouchers: Voucher[];
  };
  payments: {
    records: PaymentRecord[];
    reconciliations: {
      id: string;
      account: string;
      statementDate: string;
      suggestedMatches: string[];
      status: "Pending" | "Reconciled";
    }[];
  };
  inventory: {
    items: InventoryItem[];
    orders: OrderFlow[];
  };
  payroll: {
    employees: {
      id: string;
      name: string;
      salary: number;
      bank: string;
      pan: string;
    }[];
    runs: PayrollRun[];
  };
  reports: {
    library: ReportMeta[];
  };
  legal: {
    escalations: Escalation[];
    cases: LegalCase[];
  };
  rewards: {
    score: number;
    coins: number;
    history: RewardEvent[];
  };
  integrations: {
    apps: IntegrationConfig[];
  };
  settings: {
    approvalWorkflows: ApprovalWorkflow[];
    backups: BackupEntry[];
    rbac: {
      twoFactor: boolean;
      ipWhitelisting: boolean;
      auditLogEvents: number;
    };
    subscription: {
      plan: "Basic" | "Pro" | "Enterprise";
      renewsOn: string;
      paymentMethod: string;
    };
  };
  admin: {
    metrics: AdminMetric[];
    fraudAlerts: FraudAlert[];
    partners: { id: string; name: string; type: string; cases: number }[];
    verifications: { id: string; company: string; status: string; submittedOn: string }[];
  };
  automation: {
    insights: Insight[];
    forecasts: Forecast[];
  };
  yearEnd: {
    closures: YearClosure[];
  };
  developer: {
    apiKeys: ApiKey[];
    webhooks: WebhookEvent[];
  };
  compliance: {
    checklists: ComplianceChecklist[];
  };
}

const initialState: AppState = {
  onboarding: {
    accountCreated: true,
    emailVerified: true,
    company: {
      businessName: "Acme Manufacturing Pvt Ltd",
      gstin: "27AAACA1234A1ZD",
      pan: "AAACA1234A",
      cin: "U12345MH2015PTC123456",
      type: "Both",
      address: {
        line1: "203 Skyline Business Park",
        line2: "MIDC Industrial Area",
        city: "Mumbai",
        state: "Maharashtra",
        postalCode: "400093"
      },
      bank: {
        accountName: "Acme Manufacturing Pvt Ltd",
        accountNumber: "123456789012",
        ifsc: "HDFC0001234"
      },
      logo: "/logo.svg",
      team: [
        { id: generateId("team"), name: "Neha Patel", email: "neha@acme.in", role: "Admin" },
        { id: generateId("team"), name: "Arjun Mehta", email: "accounts@acme.in", role: "Accountant" }
      ],
      openingBalances: [
        { ledger: "Cash", amount: 250000 },
        { ledger: "Bank", amount: 1250000 },
        { ledger: "Capital", amount: 500000 }
      ]
    }
  },
  dashboard: {
    stats: {
      receivables: 1250000,
      payables: 860000,
      cash: 325000,
      sales: 2450000,
      profit: 540000
    },
    alerts: [
      {
        id: generateId("alert"),
        title: "Invoice INV-204 is overdue",
        description: "₹85,000 due from Bright Traders since 10 days.",
        severity: "critical"
      },
      {
        id: generateId("alert"),
        title: "Low stock on Steel Coils",
        description: "Only 18 units left, reorder recommended.",
        severity: "warning"
      }
    ],
    pendingTransactions: [
      {
        id: generateId("txn"),
        buyer: "Bright Traders",
        seller: "Acme Manufacturing",
        amount: 150000,
        guaranteeActive: true,
        status: "Active",
        documents: ["Invoice INV-205", "PO-8891"],
        timeline: [
          { label: "Invoice", date: "2024-09-20", description: "Invoice issued to Bright Traders" },
          { label: "Verified", date: "2024-09-21", description: "Buyer verified the invoice" },
          { label: "Payment Due", date: "2024-10-20", description: "Awaiting payment" }
        ]
      }
    ],
    recentVouchers: [
      {
        id: generateId("vch"),
        type: "Sales Invoice",
        reference: "INV-205",
        counterparty: "Bright Traders",
        amount: 150000,
        status: "Posted",
        date: "2024-09-20",
        ledgerImpact: "Debited Sundry Debtors, Credited Sales"
      },
      {
        id: generateId("vch"),
        type: "Receipt",
        reference: "RCPT-077",
        counterparty: "Nova Retail",
        amount: 225000,
        status: "Paid",
        date: "2024-09-18",
        ledgerImpact: "Debited Bank, Credited Sundry Debtors"
      }
    ]
  },
  accounting: {
    ledgers: [
      { id: generateId("ledger"), name: "Cash", type: "Asset", balance: 325000 },
      { id: generateId("ledger"), name: "Bank", type: "Asset", balance: 1685000 },
      { id: generateId("ledger"), name: "Sales", type: "Income", balance: 2450000 },
      { id: generateId("ledger"), name: "Purchase", type: "Expense", balance: 1320000 },
      { id: generateId("ledger"), name: "GST Payable", type: "Liability", balance: 182000 }
    ],
    vouchers: []
  },
  payments: {
    records: [
      {
        id: generateId("pay"),
        counterparty: "Bright Traders",
        mode: "Bank",
        amount: 225000,
        linkedVoucher: "INV-198",
        type: "Receipt",
        date: "2024-09-15",
        status: "Cleared"
      },
      {
        id: generateId("pay"),
        counterparty: "Super Metals",
        mode: "NEFT",
        amount: 98000,
        linkedVoucher: "BILL-551",
        type: "Payment",
        date: "2024-09-16",
        status: "Pending"
      }
    ],
    reconciliations: [
      {
        id: generateId("rec"),
        account: "HDFC Bank - 1234",
        statementDate: "2024-09-30",
        suggestedMatches: ["RCPT-077 ↔ NEFT8798", "PAY-662 ↔ CHQ-9921"],
        status: "Pending"
      }
    ]
  },
  inventory: {
    items: [
      {
        id: generateId("item"),
        sku: "STEEL-004",
        name: "Steel Coil 5mm",
        uom: "Kg",
        hsn: "7208",
        gst: 18,
        quantity: 18,
        reorderLevel: 25,
        valuation: 540000
      },
      {
        id: generateId("item"),
        sku: "COMP-112",
        name: "Control Panel Assembly",
        uom: "Unit",
        hsn: "8537",
        gst: 18,
        quantity: 42,
        reorderLevel: 30,
        valuation: 890000
      }
    ],
    orders: [
      {
        id: generateId("order"),
        type: "Sales",
        status: "Invoiced",
        reference: "SO-9081",
        customer: "Bright Traders",
        value: 320000,
        stage: "Awaiting Payment"
      },
      {
        id: generateId("order"),
        type: "Purchase",
        status: "GRN Created",
        reference: "PO-7754",
        customer: "SteelMint Suppliers",
        value: 210000,
        stage: "Invoice Pending"
      }
    ]
  },
  payroll: {
    employees: [
      { id: generateId("emp"), name: "Karan Singh", salary: 45000, bank: "HDFC-1234", pan: "ASDPS1234J" },
      { id: generateId("emp"), name: "Ria Nair", salary: 60000, bank: "ICICI-5567", pan: "BGTPN4567Q" }
    ],
    runs: [
      {
        id: generateId("payroll"),
        period: "Sep 2024",
        employees: 48,
        gross: 2150000,
        processedOn: "2024-09-28",
        status: "Processed"
      }
    ]
  },
  reports: {
    library: [
      {
        id: generateId("report"),
        name: "Balance Sheet",
        lastGenerated: "2024-09-30",
        format: ["PDF", "Excel", "Tally XML"]
      },
      {
        id: generateId("report"),
        name: "GST GSTR-1",
        lastGenerated: "2024-09-25",
        format: ["JSON", "Excel"]
      }
    ]
  },
  legal: {
    escalations: [
      {
        id: generateId("esc"),
        invoiceNumber: "INV-188",
        buyer: "Vertex Components",
        amount: 98000,
        stage: "Notice Sent",
        raisedOn: "2024-09-05",
        documents: ["Invoice", "Reminder Trail", "Contract"]
      }
    ],
    cases: [
      {
        id: generateId("case"),
        caseId: "PS-LGL-2219",
        partner: "LexTrust LLP",
        status: "Awaiting Response",
        nextAction: "Follow-up call scheduled",
        updatedOn: "2024-09-22"
      }
    ]
  },
  rewards: {
    score: 782,
    coins: 1450,
    history: [
      {
        id: generateId("reward"),
        description: "On-time payment from Nova Retail",
        delta: 12,
        coinsEarned: 120,
        date: "2024-09-18"
      },
      {
        id: generateId("reward"),
        description: "Escalation resolved",
        delta: -20,
        coinsEarned: -50,
        date: "2024-09-09"
      }
    ]
  },
  integrations: {
    apps: [
      {
        id: generateId("int"),
        name: "Tally Prime",
        type: "Accounting",
        status: "Connected",
        lastSync: "2024-09-29"
      },
      {
        id: generateId("int"),
        name: "RazorpayX",
        type: "Banking",
        status: "Connected",
        lastSync: "2024-09-30"
      }
    ]
  },
  settings: {
    approvalWorkflows: [
      {
        id: generateId("appr"),
        name: "High Value Payments",
        rule: "Payments above ₹50,000 require Admin approval",
        approvers: ["Neha Patel", "Finance Controller"]
      }
    ],
    backups: [
      {
        id: generateId("backup"),
        schedule: "Daily 11:00 PM",
        destination: "AWS S3 (Mumbai Region)",
        lastRun: "2024-09-30 23:05"
      }
    ],
    rbac: {
      twoFactor: true,
      ipWhitelisting: false,
      auditLogEvents: 486
    },
    subscription: {
      plan: "Pro",
      renewsOn: "2025-03-01",
      paymentMethod: "Visa •••• 3210"
    }
  },
  admin: {
    metrics: [
      { id: generateId("metric"), label: "Active Companies", value: "1,284" },
      { id: generateId("metric"), label: "Monthly Volume", value: "₹182 Cr" }
    ],
    fraudAlerts: [
      {
        id: generateId("fraud"),
        description: "Unusual refund pattern detected for Buyer ID BYR-8831",
        severity: "High",
        reportedOn: "2024-09-27"
      }
    ],
    partners: [
      { id: generateId("partner"), name: "LexTrust LLP", type: "Law Firm", cases: 18 },
      { id: generateId("partner"), name: "FinAudit CA", type: "Auditor", cases: 12 }
    ],
    verifications: [
      {
        id: generateId("kyc"),
        company: "Bright Traders LLP",
        status: "Pending Docs",
        submittedOn: "2024-09-26"
      }
    ]
  },
  automation: {
    insights: [
      {
        id: generateId("insight"),
        message: "You can save ₹15,000 in GST interest by clearing INV-188 before Oct 5.",
        category: "Savings",
        publishedOn: "2024-09-28"
      },
      {
        id: generateId("insight"),
        message: "Payment collection speed dropped 10% compared to last month.",
        category: "Collections",
        publishedOn: "2024-09-29"
      }
    ],
    forecasts: [
      {
        id: generateId("forecast"),
        title: "Projected Cashflow",
        outlook: "Positive",
        horizon: "Next 90 days"
      }
    ]
  },
  yearEnd: {
    closures: [
      {
        id: generateId("closure"),
        year: "FY 2023-24",
        status: "Locked",
        completedOn: "2024-04-10"
      }
    ]
  },
  developer: {
    apiKeys: [
      {
        id: generateId("key"),
        label: "Production API",
        scope: ["invoices", "payments", "webhooks"],
        createdOn: "2024-01-12",
        lastUsed: "2024-09-30"
      }
    ],
    webhooks: [
      {
        id: generateId("hook"),
        endpoint: "https://acme.in/api/webhooks/paysure",
        event: "payment.cleared",
        status: "Active",
        lastTriggered: "2024-09-30"
      }
    ]
  },
  compliance: {
    checklists: [
      {
        id: generateId("comp"),
        name: "SOC2 Type-II",
        status: "Compliant",
        updatedOn: "2024-09-01"
      },
      {
        id: generateId("comp"),
        name: "Data Residency",
        status: "Action Required",
        updatedOn: "2024-09-20"
      }
    ]
  }
};

type AppStateContextValue = {
  state: AppState;
  updateState: (updater: (previous: AppState) => AppState) => void;
  addVoucher: (voucher: Omit<Voucher, "id">) => void;
  recordPayment: (payment: Omit<PaymentRecord, "id">) => void;
  createPaySureDeal: (transaction: Omit<PaySureTransaction, "id" | "timeline"> & { timeline?: PaySureTransaction["timeline"] }) => void;
  addInventoryItem: (item: Omit<InventoryItem, "id">) => void;
  addOrderFlow: (order: Omit<OrderFlow, "id">) => void;
  processPayroll: (run: Omit<PayrollRun, "id">) => void;
  pushReport: (report: Omit<ReportMeta, "id">) => void;
  raiseEscalation: (escalation: Omit<Escalation, "id">) => void;
  assignLegalCase: (legalCase: Omit<LegalCase, "id">) => void;
  updateRewards: (event: Omit<RewardEvent, "id">) => void;
  connectIntegration: (integration: Omit<IntegrationConfig, "id">) => void;
  addInsight: (insight: Omit<Insight, "id">) => void;
  addForecast: (forecast: Omit<Forecast, "id">) => void;
  closeYear: (closure: Omit<YearClosure, "id">) => void;
  addApiKey: (key: Omit<ApiKey, "id">) => void;
  addWebhook: (hook: Omit<WebhookEvent, "id">) => void;
  updateCompliance: (checklist: Omit<ComplianceChecklist, "id">) => void;
};

const AppStateContext = createContext<AppStateContextValue | undefined>(undefined);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

  const value = useMemo<AppStateContextValue>(() => {
    const updateState = (updater: (previous: AppState) => AppState) => {
      setState(prev => updater(prev));
    };

    return {
      state,
      updateState,
      addVoucher: voucher => {
        const enriched: Voucher = { ...voucher, id: generateId("vch") };
        setState(prev => ({
          ...prev,
          accounting: {
            ...prev.accounting,
            vouchers: [enriched, ...prev.accounting.vouchers]
          },
          dashboard: {
            ...prev.dashboard,
            recentVouchers: [enriched, ...prev.dashboard.recentVouchers].slice(0, 6)
          }
        }));
      },
      recordPayment: payment => {
        const entry: PaymentRecord = { ...payment, id: generateId("pay") };
        setState(prev => ({
          ...prev,
          payments: {
            ...prev.payments,
            records: [entry, ...prev.payments.records]
          }
        }));
      },
      createPaySureDeal: transaction => {
        const entry: PaySureTransaction = {
          ...transaction,
          id: generateId("txn"),
          timeline:
            transaction.timeline ?? [
              {
                label: "Created",
                date: new Date().toISOString().slice(0, 10),
                description: "PaySure deal initiated"
              }
            ]
        };
        setState(prev => ({
          ...prev,
          dashboard: {
            ...prev.dashboard,
            pendingTransactions: [entry, ...prev.dashboard.pendingTransactions]
          }
        }));
      },
      addInventoryItem: item => {
        const record: InventoryItem = { ...item, id: generateId("item") };
        setState(prev => ({
          ...prev,
          inventory: {
            ...prev.inventory,
            items: [record, ...prev.inventory.items]
          }
        }));
      },
      addOrderFlow: order => {
        const record: OrderFlow = { ...order, id: generateId("order") };
        setState(prev => ({
          ...prev,
          inventory: {
            ...prev.inventory,
            orders: [record, ...prev.inventory.orders]
          }
        }));
      },
      processPayroll: run => {
        const record: PayrollRun = { ...run, id: generateId("payroll") };
        setState(prev => ({
          ...prev,
          payroll: {
            ...prev.payroll,
            runs: [record, ...prev.payroll.runs]
          }
        }));
      },
      pushReport: report => {
        const record: ReportMeta = { ...report, id: generateId("report") };
        setState(prev => ({
          ...prev,
          reports: {
            ...prev.reports,
            library: [record, ...prev.reports.library]
          }
        }));
      },
      raiseEscalation: escalation => {
        const record: Escalation = { ...escalation, id: generateId("esc") };
        setState(prev => ({
          ...prev,
          legal: {
            ...prev.legal,
            escalations: [record, ...prev.legal.escalations]
          }
        }));
      },
      assignLegalCase: legalCase => {
        const record: LegalCase = { ...legalCase, id: generateId("case") };
        setState(prev => ({
          ...prev,
          legal: {
            ...prev.legal,
            cases: [record, ...prev.legal.cases]
          }
        }));
      },
      updateRewards: event => {
        setState(prev => ({
          ...prev,
          rewards: {
            score: prev.rewards.score + event.delta,
            coins: prev.rewards.coins + event.coinsEarned,
            history: [{ ...event, id: generateId("reward") }, ...prev.rewards.history]
          }
        }));
      },
      connectIntegration: integration => {
        const record: IntegrationConfig = { ...integration, id: generateId("int") };
        setState(prev => ({
          ...prev,
          integrations: {
            apps: [record, ...prev.integrations.apps]
          }
        }));
      },
      addInsight: insight => {
        const record: Insight = { ...insight, id: generateId("insight") };
        setState(prev => ({
          ...prev,
          automation: {
            ...prev.automation,
            insights: [record, ...prev.automation.insights]
          }
        }));
      },
      addForecast: forecast => {
        const record: Forecast = { ...forecast, id: generateId("forecast") };
        setState(prev => ({
          ...prev,
          automation: {
            ...prev.automation,
            forecasts: [record, ...prev.automation.forecasts]
          }
        }));
      },
      closeYear: closure => {
        const record: YearClosure = { ...closure, id: generateId("closure") };
        setState(prev => ({
          ...prev,
          yearEnd: {
            closures: [record, ...prev.yearEnd.closures]
          }
        }));
      },
      addApiKey: key => {
        const record: ApiKey = { ...key, id: generateId("key") };
        setState(prev => ({
          ...prev,
          developer: {
            ...prev.developer,
            apiKeys: [record, ...prev.developer.apiKeys]
          }
        }));
      },
      addWebhook: hook => {
        const record: WebhookEvent = { ...hook, id: generateId("hook") };
        setState(prev => ({
          ...prev,
          developer: {
            ...prev.developer,
            webhooks: [record, ...prev.developer.webhooks]
          }
        }));
      },
      updateCompliance: checklist => {
        const record: ComplianceChecklist = { ...checklist, id: generateId("comp") };
        setState(prev => ({
          ...prev,
          compliance: {
            checklists: [record, ...prev.compliance.checklists]
          }
        }));
      }
    };
  }, [state]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
}

export function useAppState() {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error("useAppState must be used within AppStateProvider");
  }
  return context;
}
