"use client";

import { CheckCircle2, RotateCcw } from "lucide-react";
import { useState } from "react";
import { isPendingReportReview } from "../report-review";
import type {
  ReportReviewDecision,
  ReportReviewHandler,
  ReportReviewHistoryEntry,
} from "../report-review.types";

const panel = "min-w-0 rounded-xl border border-border bg-card";
const outline =
  "inline-flex h-9 items-center justify-center gap-2 rounded-md border border-border px-3 text-xs hover:bg-accent disabled:opacity-50";
const primary =
  "inline-flex h-9 items-center justify-center gap-2 rounded-md bg-primary px-3 text-xs text-primary-foreground disabled:opacity-50";

export function ReportReviewPanel({
  status,
  history = [],
  approvalLabel,
  onReview,
}: {
  status: string;
  history?: readonly ReportReviewHistoryEntry[];
  approvalLabel: string;
  onReview?: ReportReviewHandler;
}) {
  const [comments, setComments] = useState("");
  const pending = isPendingReportReview(status);
  const editable = pending && !!onReview;

  function review(decision: ReportReviewDecision) {
    if (!editable || (decision === "return" && !comments.trim())) return;
    onReview?.(decision, comments.trim());
    setComments("");
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className={panel}>
        <h2 className="border-b border-border p-4 text-sm font-medium">
          Review
        </h2>
        <div className="space-y-3 p-4">
          <label className="block text-xs uppercase text-muted-foreground">
            Review comments
            <textarea
              disabled={!editable}
              value={comments}
              onChange={(event) => setComments(event.target.value)}
              className="mt-2 block w-full rounded-md border border-border bg-background p-3 text-sm normal-case outline-none focus:border-primary"
              rows={3}
              placeholder="Notes for the employee — required when returning for correction"
            />
          </label>
          <div className="flex flex-wrap justify-end gap-2">
            <button
              type="button"
              disabled={!editable || !comments.trim()}
              className={outline}
              onClick={() => review("return")}
            >
              <RotateCcw className="size-4" />
              Return for correction
            </button>
            <button
              type="button"
              disabled={!editable}
              className={primary}
              onClick={() => review("approve")}
            >
              <CheckCircle2 className="size-4" />
              {approvalLabel}
            </button>
          </div>
          {pending && !onReview && (
            <p className="text-xs text-muted-foreground">
              Review actions require a server connection.
            </p>
          )}
        </div>
      </section>
      <section className={panel}>
        <h2 className="border-b border-border p-4 text-sm font-medium">
          Approval history
        </h2>
        <div className="space-y-3 p-4" aria-live="polite">
          {history.map((item) => (
            <div key={item.id} className="flex gap-3 text-sm">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
              <div className="min-w-0">
                {item.action}{" "}
                <span className="text-muted-foreground">· {item.actor}</span>
                <p className="text-xs text-muted-foreground">{item.date}</p>
                {item.notes && (
                  <p className="text-xs whitespace-pre-wrap break-words">
                    {item.notes}
                  </p>
                )}
              </div>
            </div>
          ))}
          {!history.length && (
            <p className="text-sm text-muted-foreground">
              No approval history.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
