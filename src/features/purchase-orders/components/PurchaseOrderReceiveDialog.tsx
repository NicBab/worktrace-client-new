"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { PurchaseOrderLineRecord } from "../purchase-orders.types";

export function PurchaseOrderReceiveDialog({ line, onClose }: {
  line: PurchaseOrderLineRecord;
  onClose: () => void;
}) {
  const [status, setStatus] = useState("");
  return (
    <FormDialog title={`Receive — ${line.itemName}`} onClose={onClose} className="max-w-md">
      <form className="mt-5 space-y-4" onChange={() => setStatus("")} onSubmit={(event) => {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        const received = Number(form.get("received"));
        const damaged = Number(form.get("damaged"));
        const rejected = Number(form.get("rejected"));
        if (![received, damaged, rejected].every((value) => Number.isFinite(value) && value >= 0) || received <= 0 || received > line.remainingQuantity || damaged + rejected > received + 1e-9) {
          setStatus("Enter a positive received quantity within the remaining balance. Damaged and rejected quantities cannot exceed received quantity.");
          return;
        }
        setStatus("Development preview — no receipt or inventory transaction has been saved.");
      }}>
        <dl className="space-y-1 rounded-lg bg-muted/30 p-3 text-sm">
          {[
            ["Ordered", `${line.quantity} ${line.unitOfMeasure}`],
            ["Already Received", line.receivedQuantity],
            ["Remaining", line.remainingQuantity],
          ].map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className={`font-medium ${label === "Remaining" ? "text-primary" : ""}`}>{value}</dd>
            </div>
          ))}
        </dl>
        <div className="grid grid-cols-3 gap-3">
          {[["Received", "received", line.remainingQuantity], ["Damaged", "damaged", 0], ["Rejected", "rejected", 0]].map(([label, name, value]) => (
            <label key={name} className="block min-w-0 space-y-2">
              <span className="block text-sm font-medium">{label}</span>
              <input
                name={String(name)}
                type="number"
                min="0"
                step="0.01"
                max={line.remainingQuantity}
                defaultValue={value}
                required={name === "received"}
                className={`${compactField} w-full min-w-0`}
              />
            </label>
          ))}
        </div>
        <label className="block space-y-2">
          <span className="block text-sm font-medium">Lot Number</span>
          <input name="lotNumber" placeholder="Optional" className={`${compactField} w-full`} />
        </label>
        <label className="block space-y-2">
          <span className="block text-sm font-medium">Condition</span>
          <SelectField name="condition" defaultValue="good">
            <option value="good">Good</option>
            <option value="damaged">Damaged</option>
            <option value="rejected">Rejected</option>
          </SelectField>
        </label>
        <label className="block space-y-2">
          <span className="block text-sm font-medium">Notes</span>
          <textarea
            name="notes"
            rows={3}
            className="wt-focus-ring block w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          />
        </label>
        {status && <p role="status" className="text-xs text-muted-foreground">{status}</p>}
        <footer className="flex flex-wrap justify-end gap-2">
          <button type="button" className={recordOutline} onClick={onClose}>Cancel</button>
          <Button type="submit" className="text-sm">Receive</Button>
        </footer>
      </form>
    </FormDialog>
  );
}
