export type ReportReviewDecision = "approve" | "return";

export type ReportReviewHistoryEntry = {
  id: string;
  action: "Approved" | "Returned for Correction";
  actor: string;
  date: string;
  notes: string;
};

export type ReportReviewHandler = (
  decision: ReportReviewDecision,
  comments: string,
) => void;
