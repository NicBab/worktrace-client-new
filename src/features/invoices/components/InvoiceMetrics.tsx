import { AlertTriangle, CheckCircle2, DollarSign, Receipt } from "lucide-react";
import { formatCurrency } from "@/lib/format-currency";
import type { InvoiceRecord } from "../invoices.types";
import { getInvoiceMetrics } from "../invoices.utils";

export function InvoiceMetrics({
  records,
}: {
  records?: readonly InvoiceRecord[];
}) {
  const metrics = records ? getInvoiceMetrics(records) : undefined;
  const cards = [
    {
      label: "Total Invoices",
      value: metrics?.total,
      icon: Receipt,
      color: "text-primary",
    },
    {
      label: "Outstanding",
      value: formatCurrency(metrics?.outstanding),
      icon: DollarSign,
      color: "text-amber-400 [.theme-light_&]:text-amber-700",
    },
    {
      label: "Overdue",
      value: metrics?.overdue,
      icon: AlertTriangle,
      color: "text-destructive",
    },
    {
      label: "Paid",
      value: metrics?.paid,
      icon: CheckCircle2,
      color: "text-emerald-400 [.theme-light_&]:text-emerald-700",
    },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {cards.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="wt-surface space-y-1.5 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <Icon className={`size-4 shrink-0 ${color}`} aria-hidden="true" />
          </div>
          <p className="text-2xl font-semibold tracking-tight tabular-nums">
            {value ?? "—"}
          </p>
        </div>
      ))}
    </div>
  );
}
