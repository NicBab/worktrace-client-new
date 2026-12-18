"use client";

import { FormDialog } from "@/components/ui/FormDialog";
import { formatDateLabel } from "@/lib/date";
import type { PurchaseOrderLineRecord, PurchaseOrderRecord } from "../purchase-orders.types";

export function PurchaseOrderLineDetailDialog({ order, line, onClose }: {
  order: PurchaseOrderRecord;
  line: PurchaseOrderLineRecord;
  onClose: () => void;
}) {
  const fields = [
    ["PO ID", line.poId],
    ["PO Number", order.poNumber],
    ["Line Number", line.lineNumber],
    ["Item ID", line.itemId],
    ["Item Number", line.itemNumber],
    ["Item Name", line.itemName],
    ["Item Description", line.description],
    ["Quantity", line.quantity],
    ["Unit of Measure", line.unitOfMeasure],
    ["Unit Cost", line.unitCost],
    ["Line Total", line.lineTotal],
    ["Expected Date", formatDateLabel(line.expectedDate ?? "", { month: "numeric", day: "numeric", year: "numeric" })],
    ["Received Quantity", line.receivedQuantity],
    ["Remaining Quantity", line.remainingQuantity],
    ["Status", line.status],
    ["Created Date", formatDateLabel(line.createdDate ?? "", {
      year: "numeric",
      month: "numeric",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit"
    })],
    ["Is Sample", line.isSample ? "Yes" : "No"],
  ];
  return (
    <FormDialog
      title={order.poNumber}
      description="Full record details"
      onClose={onClose}
      className="max-w-2xl"
    >
      <dl className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {fields.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 break-words text-sm">{value ?? "—"}</dd>
          </div>
        ))}
      </dl>
    </FormDialog>
  );
}
