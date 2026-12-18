"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { PurchaseOrderItemOption, PurchaseOrderLineDraft } from "../purchase-orders.types";
import { draftLineTotal, formatPurchaseOrderMoney, isValidDraftLine } from "../purchase-orders.utils";
import { PurchaseOrderDraftLineFields } from "./PurchaseOrderDraftLines";

export function PurchaseOrderAddLineDialog({ items, onClose }: {
  items: readonly PurchaseOrderItemOption[];
  onClose: () => void;
}) {
  const [line, setLine] = useState<PurchaseOrderLineDraft>({ id: 0, itemId: "", quantity: "1", unitCost: "0" });
  const [status, setStatus] = useState("");
  return (
    <FormDialog title="Add PO Line" onClose={onClose} className="max-w-md">
      <form className="mt-5 space-y-4" onChange={() => setStatus("")} onSubmit={(event) => {
        event.preventDefault();
        setStatus(isValidDraftLine(line) ? "Development preview — no line has been added." : "Select an item and enter a valid quantity and unit cost.");
      }}>
        <PurchaseOrderDraftLineFields line={line} items={items} onChange={setLine} />
        <label className="block space-y-2">
          <span className="block text-sm font-medium">Expected Date</span>
          <input type="date" name="expectedDate" className={`${compactField} block w-full min-w-0`} />
        </label>
        <div className="flex justify-between rounded-lg bg-muted/30 p-3 text-sm">
          <span className="text-muted-foreground">Line Total</span>
          <span>{formatPurchaseOrderMoney(draftLineTotal(line))}</span>
        </div>
        {status && <p role="status" className="text-xs text-muted-foreground">{status}</p>}
        <footer className="flex flex-wrap justify-end gap-2">
          <button type="button" className={recordOutline} onClick={onClose}>Cancel</button>
          <Button type="submit" className="text-sm">Add Line</Button>
        </footer>
      </form>
    </FormDialog>
  );
}
