"use client";

import { FormDialog } from "@/components/ui/FormDialog";
import type { BillingCandidate } from "../billing-review.types";
import {
  billingDetailStatusLabels,
  billingMethodLabels,
  formatBillingDetailDate,
} from "../billing-review.utils";

export function BillingReviewRecordDialog({
  record,
  onClose,
}: {
  record: BillingCandidate;
  onClose: () => void;
}) {
  const fields: [string, string | number | undefined][] = [
    ["Adjusted Quantity", record.adjustedQuantity],
    ["Notes", record.notes],
    ["Service Date", formatBillingDetailDate(record.serviceDate)],
    ["Rate Book Name", record.rateBookName],
    ["Rate Book ID", record.rateBookId],
    ["Customer ID", record.customerId],
    ["Extended Cost", record.extendedCost],
    ["Source Description", record.sourceDescription],
    ["Calculated Unit Price", record.calculatedUnitPrice],
    ["Adjusted Unit Price", record.adjustedUnitPrice],
    ["Quantity", record.quantity],
    ["Margin Percent", record.marginPercent],
    [
      "Billing Method",
      record.billingMethod === "time_and_material"
        ? "Time And Material"
        : billingMethodLabels[record.billingMethod],
    ],
    ["Customer Name", record.customerName],
    ["Proposed Amount", record.proposedAmount],
    ["Unit", record.unit],
    ["Cost Code Name", record.costCodeName],
    ["Source Type", record.sourceType],
    ["Unit Cost", record.unitCost],
    ["Work Order Number", record.workOrderNumber],
    ["Cost Code ID", record.costCodeId],
    ["Work Order ID", record.workOrderId],
    ["Status", billingDetailStatusLabels[record.status]],
    ["Created Date", formatBillingDetailDate(record.createdDate, true)],
    [
      "Is Sample",
      record.isSample === undefined
        ? undefined
        : record.isSample
          ? "Yes"
          : "No",
    ],
  ];
  return (
    <FormDialog
      title={record.workOrderNumber}
      description="Full record details"
      onClose={onClose}
      className="max-w-2xl"
    >
      <dl className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {fields.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">
              {label}
            </dt>
            <dd className="mt-0.5 break-words text-sm">{value ?? "—"}</dd>
          </div>
        ))}
      </dl>
    </FormDialog>
  );
}
