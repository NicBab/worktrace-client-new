import type { FinancialOverviewData } from "@/features/dashboard/financial-overview.types";

// Historical screenshot snapshot, not a live financial ledger.
export const financialOverviewPreview: FinancialOverviewData = {
  unbilledRevenue: 12988,
  readyForReview: 2,
  invoicesSent: 7,
  accountsReceivable: 84119,
  pastDue: 59780,
  paymentsThisMonth: 10050,
  grossMargin: 1.23,
  estimatesAwaitingResponse: 2,
  changeOrdersPending: 3,
  approvedForInvoice: 2,
  overdueInvoices: [
    {
      number: "INV-2026-000094",
      customer: "Baylor Medical Center",
      amount: 9472,
      dueDate: "2026-08-20",
    },
    {
      number: "INV-2026-000091",
      customer: "Vistra Energy",
      amount: 28001,
      dueDate: "2026-08-13",
    },
    {
      number: "INV-2026-000092",
      customer: "Trinity Industries",
      amount: 16107,
      dueDate: "2026-07-19",
    },
    {
      number: "INV-2026-000088",
      customer: "City of Plano",
      amount: 6200,
      dueDate: "2026-07-14",
    },
  ],
  syncIssues: [],
};
