import { formatCurrency } from "@/lib/format-currency";
import type { BillingCandidate } from "../billing-review.types";
import { getBillingMetrics } from "../billing-review.utils";

export function BillingReviewMetrics({
  records,
}: {
  records?: readonly BillingCandidate[];
}) {
  const metrics = records ? getBillingMetrics(records) : undefined;
  const cards = [
    { label: "Ready for Review", value: metrics?.ready },
    {
      label: "Approved",
      value: metrics?.approved,
      color: "text-emerald-400 [.theme-light_&]:text-emerald-700",
    },
    { label: "Approved Total", value: formatCurrency(metrics?.approvedTotal) },
  ];
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
      {cards.map(({ label, value, color }) => (
        <div key={label} className="wt-surface p-3">
          <p className="text-xs text-muted-foreground">{label}</p>
          <p
            className={`mt-1 text-lg font-semibold tracking-tight tabular-nums ${color ?? ""}`}
          >
            {value ?? "—"}
          </p>
        </div>
      ))}
    </div>
  );
}
