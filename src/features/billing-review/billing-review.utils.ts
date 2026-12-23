import type {
  BillingCandidate,
  BillingCandidateStatus,
  BillingMethod,
  BillingSourceType,
} from "./billing-review.types";
import { formatDateLabel } from "@/lib/date";

export const billingStatusLabels: Record<BillingCandidateStatus, string> = {
  not_ready: "Not Ready",
  ready_for_review: "Ready",
  in_review: "In Review",
  approved_for_invoice: "Approved",
  held: "Held",
  excluded: "Excluded",
  added_to_invoice: "Added to Invoice",
};

export const billingDetailStatusLabels: Record<BillingCandidateStatus, string> =
  {
    ...billingStatusLabels,
    ready_for_review: "Ready For Review",
    approved_for_invoice: "Approved For Invoice",
  };

export const billingMethodLabels: Record<BillingMethod, string> = {
  time_and_material: "Time & Material",
  progress_billing: "Progress Billing",
  milestone: "Milestone",
  fixed_price: "Fixed Price",
};

export const billingSourceLabels: Record<BillingSourceType, string> = {
  labor: "Labor",
  material: "Material",
  expense: "Expense",
  equipment: "Equipment",
  subcontractor: "Subcontractor",
  other: "Other",
};

export function filterBillingCandidates(
  records: readonly BillingCandidate[],
  search: string,
  status: string,
) {
  const term = search.trim().toLowerCase();
  return records.filter(
    (record) =>
      (!status || record.status === status) &&
      [
        record.customerName,
        record.workOrderNumber,
        record.sourceDescription,
        billingSourceLabels[record.sourceType],
        billingMethodLabels[record.billingMethod],
        billingStatusLabels[record.status],
        formatDateLabel(record.displayDate),
      ].some((value) => value.toLowerCase().includes(term)),
  );
}

export function getBillingMetrics(records: readonly BillingCandidate[]) {
  const approved = records.filter(
    (record) => record.status === "approved_for_invoice",
  );
  return {
    ready: records.filter((record) => record.status === "ready_for_review")
      .length,
    approved: approved.length,
    approvedTotal:
      approved.reduce(
        (sum, record) => sum + Math.round(record.proposedAmount * 100),
        0,
      ) / 100,
  };
}

export function canReviewBillingCandidate(record: BillingCandidate) {
  return ["not_ready", "ready_for_review", "in_review", "held"].includes(
    record.status,
  );
}

export function formatBillingDetailDate(value?: string, includeTime = false) {
  return !value
    ? undefined
    : formatDateLabel(value, {
        month: "numeric",
        day: "numeric",
        year: "numeric",
        ...(includeTime
          ? { hour: "numeric", minute: "2-digit", second: "2-digit" }
          : {}),
      });
}
