import { formatDateLabel } from "@/lib/date";
import type {
  CreditMemoRecord,
  CreditMemoReason,
  CreditMemoStatus,
  CreditMemoSyncStatus,
} from "./credit-memos.types";

export const creditMemoStatusLabels: Record<CreditMemoStatus, string> = {
  draft: "Draft",
  internal_review: "Internal Review",
  approved: "Approved",
  issued: "Issued",
  applied: "Applied",
  partially_applied: "Partially Applied",
  fully_applied: "Fully Applied",
  voided: "Voided",
  exported: "Exported",
};

export const creditMemoReasonLabels: Record<CreditMemoReason, string> = {
  billing_error: "Billing Error",
  customer_concession: "Customer Concession",
  returned_material: "Returned Material",
  service_adjustment: "Service Adjustment",
  duplicate_invoice: "Duplicate Invoice",
  tax_correction: "Tax Correction",
  scope_correction: "Scope Correction",
  other: "Other",
  goodwill: "Goodwill",
  billing_adjustment: "Billing Adjustment",
};

export const creditMemoSyncLabels: Record<CreditMemoSyncStatus, string> = {
  not_synced: "Not Synced",
  pending: "Pending",
  synced: "Synced",
  failed: "Failed",
};

export function filterCreditMemos<T extends CreditMemoRecord>(
  records: readonly T[],
  search: string,
) {
  const query = search.trim().toLowerCase();
  return records.filter((row) =>
    [
      row.number,
      row.customerName,
      row.originalInvoiceNumber ?? "",
      formatDateLabel(row.displayDate ?? row.creditDate ?? ""),
      creditMemoReasonLabels[row.reason],
      creditMemoStatusLabels[row.status],
    ].some((value) => value.toLowerCase().includes(query)),
  );
}

export function formatCreditMemoDetailDate(
  value?: string,
  includeTime = false,
) {
  return value
    ? formatDateLabel(value, {
        month: "numeric",
        day: "numeric",
        year: "numeric",
        ...(includeTime
          ? { hour: "numeric", minute: "2-digit", second: "2-digit" }
          : {}),
      })
    : undefined;
}
