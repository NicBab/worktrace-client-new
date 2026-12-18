import { CheckCircle2, ClipboardList, Clock } from "lucide-react";
import type { PurchaseOrderRecord } from "../purchase-orders.types";

export function PurchaseOrderMetrics({ orders, toReorderCount }: {
  orders?: readonly PurchaseOrderRecord[];
  toReorderCount?: number;
}) {
  const metrics = [
    {
      label: "Total POs",
      value: orders?.length,
      icon: ClipboardList,
      color: "bg-primary/10 text-primary ring-primary/15"
    },
    {
      label: "Pending Approval",
      value: orders?.filter((order) => order.status === "pending_approval").length,
      icon: Clock,
      color: "bg-warning/10 text-warning ring-warning/15"
    },
    {
      label: "Received",
      value: orders?.filter((order) => order.status === "received").length,
      icon: CheckCircle2,
      color: "bg-success/10 text-success ring-success/15"
    },
    {
      label: "To Reorder",
      value: toReorderCount,
      icon: Clock,
      color: "bg-warning/10 text-warning ring-warning/15"
    },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {metrics.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="wt-surface flex items-center gap-3 p-4">
          <div className={`grid size-9 shrink-0 place-items-center rounded-lg ring-1 ${color}`}>
            <Icon className="size-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className="text-xl font-semibold tracking-tight tabular-nums">{value ?? "—"}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
