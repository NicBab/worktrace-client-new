"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { field } from "@/components/ui/ReportEditorUI";
import { formatCurrency } from "@/lib/format-currency";
import type { ExpenseRecord, ExpenseReviewDecision } from "../expenses.types";

export function ExpenseReviewDialog({
  record,
  decision,
  onConfirm,
  onClose,
}: {
  record: ExpenseRecord;
  decision: ExpenseReviewDecision;
  onConfirm: (reason: string) => void;
  onClose: () => void;
}) {
  const id = useId();
  const [reason, setReason] = useState("");
  const reject = decision === "reject";
  return (
    <FormDialog
      title={reject ? "Reject expense" : "Approve expense"}
      description={`${formatCurrency(record.amount)} · ${record.category} · ${record.memberName}`}
      onClose={onClose}
      className="max-w-md"
    >
      <form
        className="mt-5 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!reject || reason.trim()) onConfirm(reason.trim());
        }}
      >
        {reject ? (
          <div className="space-y-2">
            <label htmlFor={id} className="block text-sm font-medium">
              Rejection reason <span className="text-destructive">*</span>
            </label>
            <textarea
              id={id}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              required
              rows={3}
              className={`${field} block w-full`}
              placeholder="Explain why this expense was rejected."
            />
          </div>
        ) : (
          <p className="text-sm">
            Approve this expense for {record.customerName}?
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose} className={recordOutline}>
            Cancel
          </button>
          <Button
            type="submit"
            disabled={reject && !reason.trim()}
            className={`text-sm ${reject ? "bg-destructive! hover:bg-destructive/90!" : ""}`}
          >
            {reject ? "Reject expense" : "Approve expense"}
          </Button>
        </div>
      </form>
    </FormDialog>
  );
}
