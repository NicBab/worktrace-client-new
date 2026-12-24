import { dateKey } from "@/lib/date";
import type {
  ReportReviewDecision,
  ReportReviewHistoryEntry,
} from "./report-review.types";

export function isPendingReportReview(status: string) {
  return status === "Submitted" || status === "Awaiting Supervisor Review";
}

export function previewReportReview(
  report: {
    status: string;
    approvalHistory?: readonly ReportReviewHistoryEntry[];
  },
  decision: ReportReviewDecision,
  comments: string,
  actor: string,
) {
  const notes = comments.trim();
  if (
    !isPendingReportReview(report.status) ||
    (decision === "return" && !notes)
  ) {
    return null;
  }

  const status =
    decision === "approve" ? "Approved" : "Returned for Correction";
  const entry: ReportReviewHistoryEntry = {
    id: crypto.randomUUID(),
    action: status,
    actor,
    date: dateKey(new Date()),
    notes,
  };

  return {
    status,
    approvalHistory: [entry, ...(report.approvalHistory ?? [])],
  };
}
