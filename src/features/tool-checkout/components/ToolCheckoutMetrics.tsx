import { AlertTriangle, CheckCircle2, ClipboardList, Hammer } from "lucide-react";
import type { ToolCheckoutRecord } from "../tool-checkout.types";
import { isToolCheckoutOverdue } from "../tool-checkout.utils";

export function ToolCheckoutMetrics({
  checkouts,
  asOf,
}: {
  checkouts?: readonly ToolCheckoutRecord[];
  asOf?: string;
}) {
  const metrics = [
    {
      label: "Tools Checked Out",
      value: checkouts?.filter(({ status }) => status === "checked_out").length,
      icon: Hammer,
      color: "text-primary",
    },
    {
      label: "Overdue Returns",
      value: asOf
        ? checkouts?.filter((checkout) => isToolCheckoutOverdue(checkout, asOf))
            .length
        : undefined,
      icon: AlertTriangle,
      color: "text-destructive",
    },
    {
      label: "Returned",
      value: checkouts?.filter(({ status }) => status === "returned").length,
      icon: CheckCircle2,
      color: "text-emerald-400 [.theme-light_&]:text-emerald-600",
    },
    {
      label: "Total Checkouts",
      value: checkouts?.length,
      icon: ClipboardList,
      color: "text-muted-foreground",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {metrics.map(({ label, value, icon: Icon, color }) => (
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
