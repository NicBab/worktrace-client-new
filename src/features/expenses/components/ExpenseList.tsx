"use client";

import { CircleCheck, CircleX, Download, Receipt } from "lucide-react";
import { DotBadge, type DotBadgeTone } from "@/components/ui/DotBadge";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { formatCurrency } from "@/lib/format-currency";
import { formatDateLabel } from "@/lib/date";
import type {
  ExpenseRecord,
  ExpenseReviewDecision,
  ExpenseStatus,
} from "../expenses.types";
import { downloadPreviewReceipt } from "../expenses.utils";

const tones: Record<ExpenseStatus, DotBadgeTone> = {
  Draft: "neutral",
  Submitted: "amber",
  Approved: "emerald",
  Rejected: "destructive",
};

export function ExpenseList({
  records,
  onOpen,
  onReview,
}: {
  records?: readonly ExpenseRecord[];
  onOpen: (record: ExpenseRecord) => void;
  onReview: (record: ExpenseRecord, decision: ExpenseReviewDecision) => void;
}) {
  return (
    <section className="wt-surface overflow-hidden" aria-label="Expenses">
      {records?.length ? (
        <ul className="divide-y divide-border">
          {records.map((record) => {
            const receipt = record.receipt;
            return (
              <li
                key={record.id}
                className="relative flex flex-wrap items-start justify-between gap-3 px-4 py-4 transition-colors hover:bg-accent/30 sm:flex-nowrap"
              >
                <button
                  type="button"
                  onClick={() => onOpen(record)}
                  aria-label={`View expense ${record.number ?? record.category} — ${record.memberName} — ${formatCurrency(record.amount)}`}
                  className="absolute inset-0 cursor-pointer rounded-md wt-focus-ring"
                />
                <div className="pointer-events-none relative min-w-0 flex-1 basis-52">
                  <div className="flex flex-wrap items-center gap-2 text-sm">
                    <strong className="font-semibold tabular-nums">
                      {formatCurrency(record.amount)}
                    </strong>
                    <span className="text-xs text-muted-foreground">
                      {record.category}
                    </span>
                    <DotBadge tone={tones[record.status]}>
                      {record.status}
                    </DotBadge>
                    {record.jobNumber && (
                      <span className="font-mono text-xs text-primary">
                        {record.jobNumber}
                      </span>
                    )}
                  </div>
                  <p className="mt-1 break-words text-xs text-muted-foreground">
                    {[
                      record.memberName,
                      formatDateLabel(record.expenseDate),
                      record.customerName,
                      record.description,
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <div className="pointer-events-none relative flex flex-wrap items-center justify-end gap-3 text-xs">
                  {receipt ? (
                    <button
                      type="button"
                      onClick={() => downloadPreviewReceipt(receipt)}
                      className="pointer-events-auto inline-flex items-center gap-1.5 rounded-md text-primary hover:underline wt-focus-ring"
                    >
                      <Download className="size-4" aria-hidden="true" /> Receipt
                    </button>
                  ) : (
                    <span className="text-muted-foreground">No receipt</span>
                  )}
                  {record.status === "Submitted" && (
                    <>
                      <button
                        type="button"
                        onClick={() => onReview(record, "approve")}
                        className="pointer-events-auto inline-flex items-center gap-1.5 rounded-md text-emerald-500 hover:underline [.theme-light_&]:text-emerald-700 wt-focus-ring"
                      >
                        <CircleCheck className="size-4" aria-hidden="true" />{" "}
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={() => onReview(record, "reject")}
                        className="pointer-events-auto inline-flex items-center gap-1.5 rounded-md text-destructive hover:underline wt-focus-ring"
                      >
                        <CircleX className="size-4" aria-hidden="true" /> Reject
                      </button>
                    </>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      ) : (
        <RecordEmpty
          icon={<Receipt className="size-5" />}
          message={
            records
              ? "No matching expenses"
              : "Expense data is not connected yet."
          }
          detail={
            records
              ? "Try another search or change the status filter."
              : "Expense records will appear here after the expense API is connected."
          }
        />
      )}
    </section>
  );
}
