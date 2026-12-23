import {
  AlertTriangle,
  ArrowRight,
  ClipboardCheck,
  CreditCard,
  FilePlus,
  FileText,
  Receipt,
  TrendingUp,
} from "lucide-react";
import type { FinancialOverviewData } from "../financial-overview.types";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});
const money = (value?: number) =>
  value === undefined ? "—" : currency.format(value);

export function FinancialOverviewMetrics({
  data,
}: {
  data?: FinancialOverviewData;
}) {
  const metrics = [
    {
      label: "Unbilled Revenue",
      value: money(data?.unbilledRevenue),
      detail: data && `${data.readyForReview} ready for review`,
      icon: FileText,
      color: "text-blue-400 [.theme-light_&]:text-blue-700",
    },
    {
      label: "Invoices Sent",
      value: data?.invoicesSent,
      detail: data && `${money(data.accountsReceivable)} A/R`,
      icon: Receipt,
      color: "text-primary",
    },
    {
      label: "Past Due",
      value: money(data?.pastDue),
      detail: data && `${data.overdueInvoices.length} overdue invoices`,
      icon: AlertTriangle,
      color: "text-destructive",
    },
    {
      label: "Payments This Month",
      value: money(data?.paymentsThisMonth),
      icon: CreditCard,
      color: "text-emerald-400 [.theme-light_&]:text-emerald-700",
    },
    {
      label: "Gross Margin",
      value: data && `${data.grossMargin}%`,
      icon: TrendingUp,
      color: "text-destructive",
    },
    {
      label: "Estimates Awaiting Response",
      value: data?.estimatesAwaitingResponse,
      icon: ClipboardCheck,
      color: "text-amber-400 [.theme-light_&]:text-amber-700",
    },
    {
      label: "Change Orders Pending",
      value: data?.changeOrdersPending,
      icon: FilePlus,
      color: "text-foreground",
    },
    {
      label: "Approved for Invoice",
      value: data?.approvedForInvoice,
      icon: ArrowRight,
      color: "text-emerald-400 [.theme-light_&]:text-emerald-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map(({ label, value, detail, icon: Icon, color }) => (
        <div key={label} className="wt-surface flex items-start gap-3 p-4">
          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-muted/20 text-muted-foreground">
            <Icon aria-hidden="true" className="size-4" />
          </span>
          <div className="min-w-0 space-y-1">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p
              className={`text-lg font-semibold tabular-nums ${data ? color : "text-muted-foreground"}`}
            >
              {value ?? "—"}
            </p>
            {detail && (
              <p className="text-xs text-muted-foreground">{detail}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
