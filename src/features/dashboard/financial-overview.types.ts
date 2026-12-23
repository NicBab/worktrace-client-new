export interface FinancialOverviewData {
  unbilledRevenue: number;
  readyForReview: number;
  invoicesSent: number;
  accountsReceivable: number;
  pastDue: number;
  paymentsThisMonth: number;
  grossMargin: number;
  estimatesAwaitingResponse: number;
  changeOrdersPending: number;
  approvedForInvoice: number;
  overdueInvoices: readonly {
    number: string;
    customer: string;
    amount: number;
    dueDate: string;
  }[];
  syncIssues: readonly { id: string; description: string }[];
}
