"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { formatCurrency } from "@/lib/format-currency";
import type {
  BillingCandidate,
  BillingReviewAction,
} from "../billing-review.types";

export function BillingReviewActionDialog({
  record,
  action,
  onClose,
  onConfirm,
}: {
  record: BillingCandidate;
  action: BillingReviewAction;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const [reason, setReason] = useState("");
  const hold = action === "hold";
  return (
    <FormDialog
      title={hold ? "Hold Billing Candidate" : "Approve for Invoice"}
      onClose={onClose}
      className="max-w-md"
    >
      <form
        className="mt-4 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!hold || reason.trim()) onConfirm();
        }}
      >
        <div className="space-y-1 text-sm">
          <p className="font-medium">{record.sourceDescription}</p>
          <p className="text-muted-foreground">
            {record.workOrderNumber} · {formatCurrency(record.proposedAmount)}
          </p>
        </div>
        {hold && (
          <label className="block space-y-1.5 text-sm">
            <span>Hold reason *</span>
            <textarea
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              required
              rows={3}
              className="w-full rounded-md border border-input bg-background p-3 wt-focus-ring"
            />
          </label>
        )}
        <p className="text-xs text-muted-foreground">
          Development preview — requires a connected backend. No billing changes
          will be saved.
        </p>
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" className={recordOutline} onClick={onClose}>
            Cancel
          </button>
          <Button type="submit" disabled={hold && !reason.trim()}>
            {hold ? "Hold" : "Approve"}
          </Button>
        </div>
      </form>
    </FormDialog>
  );
}
