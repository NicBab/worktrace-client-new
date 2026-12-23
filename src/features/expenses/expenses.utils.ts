import { dateKey } from "@/lib/date";
import type {
  ExpenseDraft,
  ExpenseJobOption,
  ExpenseRecord,
  ExpenseReviewDecision,
  ExpenseTab,
} from "./expenses.types";

export function filterExpenses(
  records: readonly ExpenseRecord[],
  tab: ExpenseTab,
  search: string,
) {
  const query = search.trim().toLowerCase();
  return records.filter((record) => {
    if (tab === "pending" && record.status !== "Submitted") return false;
    if (tab === "approved" && record.status !== "Approved") return false;
    return [
      record.number,
      record.memberName,
      record.customerName,
      record.jobNumber,
      record.jobTitle,
      record.projectName,
      record.category,
      record.description,
      record.expenseDate,
      record.status,
      String(record.amount),
    ].some((value) => value?.toLowerCase().includes(query));
  });
}

export function expenseTotals(records: readonly ExpenseRecord[]) {
  let pending = 0;
  let approved = 0;
  for (const record of records) {
    const cents = Math.round(record.amount * 100);
    if (record.status === "Submitted") pending += cents;
    if (record.status === "Approved") approved += cents;
  }
  return { pending: pending / 100, approved: approved / 100 };
}

export function validateExpenseDraft(
  draft: ExpenseDraft,
  jobs: readonly ExpenseJobOption[],
) {
  if (
    !jobs.some(
      (job) =>
        job.id === draft.job.id &&
        !["completed", "cancelled"].includes(job.status.toLowerCase()),
    )
  ) {
    return "Select an active job.";
  }
  const cents = Math.round(draft.amount * 100);
  if (
    !(draft.amount > 0) ||
    !Number.isSafeInteger(cents) ||
    Math.abs(draft.amount - cents / 100) > 1e-9
  ) {
    return "Enter a positive amount with no more than two decimal places.";
  }
  const date = new Date(`${draft.expenseDate}T00:00:00`);
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(draft.expenseDate) ||
    !Number.isFinite(date.getTime()) ||
    dateKey(date) !== draft.expenseDate
  ) {
    return "Enter a valid expense date.";
  }
  const allowed =
    /^(image\/(jpeg|png|webp|gif|heic|heif|avif|bmp|tiff)|application\/pdf)$/i;
  if (
    !draft.receipt.size ||
    draft.receipt.size > 10 * 1024 * 1024 ||
    !allowed.test(draft.receipt.type)
  ) {
    return "Attach a supported image or PDF receipt up to 10 MB.";
  }
  return "";
}

export function reviewPreviewExpense(
  record: ExpenseRecord,
  decision: ExpenseReviewDecision,
  reason: string,
  date: string,
): ExpenseRecord {
  if (record.status !== "Submitted") return record;
  if (decision === "approve") {
    return {
      ...record,
      status: "Approved",
      approvedByName: "Preview reviewer",
      approvedAt: date,
    };
  }
  if (!reason.trim()) return record;
  return {
    ...record,
    status: "Rejected",
    rejectedByName: "Preview reviewer",
    rejectedAt: date,
    rejectionReason: reason.trim(),
  };
}

export function downloadPreviewReceipt(file: File) {
  const url = URL.createObjectURL(file);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = file.name;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
