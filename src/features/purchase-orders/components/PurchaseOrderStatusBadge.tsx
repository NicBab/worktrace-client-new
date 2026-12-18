import type { PurchaseOrderLineStatus, PurchaseOrderStatus } from "../purchase-orders.types";

type Status = PurchaseOrderStatus | PurchaseOrderLineStatus;

export const purchaseOrderStatusLabels: Record<Status, string> = {
  draft: "Draft",
  pending_approval: "Pending Approval",
  approved: "Approved",
  ordered: "Ordered",
  partially_received: "Partially Received",
  received: "Received",
  closed: "Closed",
  cancelled: "Cancelled",
  open: "Open",
};

const muted = "border-border bg-muted/40 text-muted-foreground";
const primary = "border-primary/20 bg-primary/10 text-primary";
const warning = "border-amber-500/20 bg-amber-500/10 text-amber-400 [.theme-light_&]:text-amber-700";
const styles: Record<Status, string> = {
  draft: muted,
  open: muted,
  closed: muted,
  pending_approval: warning,
  approved: primary,
  ordered: primary,
  partially_received: warning,
  received: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 [.theme-light_&]:text-emerald-700",
  cancelled: "border-rose-500/20 bg-rose-500/10 text-rose-400 [.theme-light_&]:text-rose-700",
};

export function PurchaseOrderStatusBadge({ status }: { status: Status; }) {
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium ${styles[status]}`}>
      <span className="size-1.5 rounded-full bg-current opacity-80" />
      {purchaseOrderStatusLabels[status]}
    </span>
  );
}
