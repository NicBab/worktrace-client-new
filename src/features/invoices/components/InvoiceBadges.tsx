import { DotBadge, type DotBadgeTone } from "@/components/ui/DotBadge";
import type { InvoiceStatus, InvoiceSyncStatus } from "../invoices.types";
import { invoiceStatusLabels, invoiceSyncLabels } from "../invoices.utils";

const invoiceTones: Partial<Record<InvoiceStatus, DotBadgeTone>> = {
  internal_review: "amber",
  approved: "cyan",
  queued_for_delivery: "primary",
  sent: "blue",
  viewed: "primary",
  partially_paid: "orange",
  paid: "emerald",
  overdue: "destructive",
  disputed: "destructive",
  void_pending: "amber",
  export_pending: "amber",
  exported: "primary",
  export_failed: "destructive",
};
const syncTones: Partial<Record<InvoiceSyncStatus, DotBadgeTone>> = {
  pending: "amber",
  syncing: "blue",
  synced: "emerald",
  failed: "destructive",
  conflict: "orange",
  requires_mapping: "amber",
};

export function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  return (
    <DotBadge tone={invoiceTones[status]}>
      {invoiceStatusLabels[status]}
    </DotBadge>
  );
}

export function InvoiceSyncBadge({ status }: { status?: InvoiceSyncStatus }) {
  return !status || status === "not_synced" ? (
    <span className="text-muted-foreground">—</span>
  ) : (
    <DotBadge tone={syncTones[status]}>{invoiceSyncLabels[status]}</DotBadge>
  );
}
