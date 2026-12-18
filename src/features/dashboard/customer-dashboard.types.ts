export interface CustomerDashboardData {
  metrics: {
    activeWorkOrders: number;
    activeProjects: number;
    pendingEstimates: number;
    pendingApprovals: number;
    openInvoices: number;
    amountDue: string;
  };
  workOrders: readonly {
    id: string;
    title: string;
    subtitle: string;
    status: string;
  }[];
  estimates: readonly {
    id: string;
    title: string;
    subtitle: string;
    amount: string;
  }[];
  invoices: readonly {
    id: string;
    title: string;
    subtitle: string;
    amount: string;
  }[];
  documents: readonly { id: string; title: string; subtitle: string }[];
}
