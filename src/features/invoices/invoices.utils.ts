import { formatDateLabel } from "@/lib/date";
import type {
  InvoiceBillingMethod,
  InvoiceDeliveryStatus,
  InvoiceDetailRecord,
  InvoiceLineSource,
  InvoiceRecord,
  InvoiceStatus,
  InvoiceSyncStatus,
} from "./invoices.types";

export const invoiceStatusLabels: Record<InvoiceStatus, string> = {
  draft: "Draft",
  internal_review: "Internal Review",
  approved: "Approved",
  queued_for_delivery: "Queued",
  sent: "Sent",
  viewed: "Viewed",
  partially_paid: "Partially Paid",
  paid: "Paid",
  overdue: "Overdue",
  disputed: "Disputed",
  void_pending: "Void Pending",
  voided: "Voided",
  written_off: "Written Off",
  export_pending: "Export Pending",
  exported: "Exported",
  export_failed: "Export Failed",
};
export const invoiceSyncLabels: Record<InvoiceSyncStatus, string> = {
  not_synced: "Not Synced",
  pending: "Pending",
  syncing: "Syncing",
  synced: "Synced",
  failed: "Failed",
  conflict: "Conflict",
  requires_mapping: "Requires Mapping",
  disconnected: "Disconnected",
  ignored: "Ignored",
};
export const invoiceBillingLabels: Record<InvoiceBillingMethod, string> = {
  time_and_material: "Time & Material",
  fixed_price: "Fixed Price",
  milestone: "Milestone",
  progress: "Progress",
  cost_plus: "Cost Plus",
  not_to_exceed: "Not to Exceed",
  unit_price: "Unit Price",
  recurring: "Recurring",
  no_charge: "No Charge",
  internal: "Internal",
};
export const invoiceCreateBillingMethods: readonly InvoiceBillingMethod[] = [
  "time_and_material",
  "fixed_price",
  "milestone",
  "progress",
  "cost_plus",
  "not_to_exceed",
];
export const invoiceDeliveryLabels: Record<InvoiceDeliveryStatus, string> = {
  not_sent: "Not Sent",
  queued: "Queued",
  sent: "Sent",
  delivered: "Delivered",
  viewed: "Viewed",
  bounced: "Bounced",
  failed: "Failed",
};
export const invoiceLineSourceLabels: Record<InvoiceLineSource, string> = {
  labor: "Labor",
  material: "Material",
  equipment: "Equipment",
  expense: "Expense",
  milestone: "Milestone",
  fixed_price: "Fixed Price",
  manual: "Manual",
  change_order: "Change Order",
};

export function filterInvoices(
  records: readonly InvoiceRecord[],
  search: string,
  status: string,
) {
  const query = search.trim().toLowerCase();
  return records.filter(
    (record) =>
      (!status || record.status === status) &&
      [
        record.number,
        record.customerName,
        formatDateLabel(record.invoiceDate ?? ""),
        formatDateLabel(record.dueDate ?? ""),
        invoiceStatusLabels[record.status],
      ].some((value) => value.toLowerCase().includes(query)),
  );
}

export function getInvoiceMetrics(records: readonly InvoiceRecord[]) {
  return {
    total: records.length,
    outstanding:
      records.reduce(
        (sum, record) => sum + Math.round(record.balanceDue * 100),
        0,
      ) / 100,
    overdue: records.filter((record) => record.status === "overdue").length,
    paid: records.filter((record) => record.status === "paid").length,
  };
}

// Issued and approved financial records are not editable in the preview.
export function canEditInvoice(record: InvoiceDetailRecord) {
  return (
    !record.isImmutable && ["draft", "internal_review"].includes(record.status)
  );
}
export function canVoidInvoice(record: InvoiceDetailRecord) {
  return (
    !record.isImmutable &&
    ["draft", "internal_review", "approved"].includes(record.status)
  );
}

export function validateInvoiceDraft(data: FormData): string | undefined {
  const customer = String(data.get("customerName") ?? "").trim();
  const method = String(data.get("billingMethod") ?? "");
  const date = String(data.get("invoiceDate") ?? "");
  const due = String(data.get("dueDate") ?? "");
  if (!customer) return "Customer is required.";
  if (!invoiceCreateBillingMethods.some((value) => value === method))
    return "Select a valid billing method.";
  if (date && due && due < date)
    return "Due date must not precede the invoice date.";
}

export function validateInvoiceLine(data: FormData): string | undefined {
  const description = String(data.get("description") ?? "").trim();
  const source = String(data.get("sourceType") ?? "");
  const qty = String(data.get("quantity") ?? "");
  const unitPrice = String(data.get("unitPrice") ?? "");
  if (!description) return "Description is required.";
  if (!Object.keys(invoiceLineSourceLabels).includes(source))
    return "Select a valid line type.";
  if (!qty.trim() || !Number.isFinite(Number(qty)) || Number(qty) <= 0)
    return "Enter a positive quantity.";
  if (
    !unitPrice.trim() ||
    !Number.isFinite(Number(unitPrice)) ||
    Number(unitPrice) < 0
  )
    return "Enter a valid non-negative unit price.";
}
