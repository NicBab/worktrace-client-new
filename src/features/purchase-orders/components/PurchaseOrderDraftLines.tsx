"use client";

import { Plus, Trash2 } from "lucide-react";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { PurchaseOrderItemOption, PurchaseOrderLineDraft } from "../purchase-orders.types";
import { draftLineTotal, formatPurchaseOrderMoney } from "../purchase-orders.utils";

export function PurchaseOrderDraftLineFields({ line, items, onChange }: {
  line: PurchaseOrderLineDraft;
  items: readonly PurchaseOrderItemOption[];
  onChange: (line: PurchaseOrderLineDraft) => void;
}) {
  return (
    <>
      <label className="block min-w-0 space-y-1.5">
        <span className="block text-sm font-medium">Item</span>
        <SelectField value={line.itemId} required onChange={(event) => {
          const item = items.find((option) => option.id === event.target.value);
          onChange({ ...line, itemId: event.target.value, unitCost: String(item?.standardCost ?? 0) });
        }}>
          <option value="" disabled>Select item</option>
          {items.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
        </SelectField>
      </label>
      <label className="block min-w-0 space-y-1.5">
        <span className="block text-sm font-medium">Quantity</span>
        <input
          type="number"
          value={line.quantity}
          step="0.01"
          min="0.01"
          required
          onChange={(event) => onChange({ ...line, quantity: event.target.value })}
          className={`${compactField} w-full min-w-0`}
        />
      </label>
      <label className="block min-w-0 space-y-1.5">
        <span className="block text-sm font-medium">Unit Cost ($)</span>
        <input
          type="number"
          value={line.unitCost}
          step="0.01"
          min="0"
          required
          onChange={(event) => onChange({ ...line, unitCost: event.target.value })}
          className={`${compactField} w-full min-w-0`}
        />
      </label>
    </>
  );
}

export function PurchaseOrderDraftLines({ lines, items, onAdd, onChange, onRemove, disabled }: {
  lines: readonly PurchaseOrderLineDraft[];
  items: readonly PurchaseOrderItemOption[];
  onAdd: () => void;
  onChange: (line: PurchaseOrderLineDraft) => void;
  onRemove: (id: number) => void;
  disabled: boolean;
}) {
  return (
    <section className="wt-surface">
      <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">Line Items</h2>
        <button
          type="button"
          disabled={disabled}
          className={`${recordOutline} px-3 py-1.5 text-xs`}
          onClick={onAdd}
        ><Plus className="size-3.5" /> Add Line</button>
      </header>
      {lines.length ? <div className="divide-y divide-border">
        {lines.map((line, index) => (
          <div
            key={line.id}
            className="grid items-end gap-3 p-4 sm:grid-cols-[minmax(0,3fr)_minmax(0,1fr)_minmax(0,1fr)_auto_auto]"
          >
            <PurchaseOrderDraftLineFields line={line} items={items} onChange={onChange} />
            <span className="pb-2 text-sm font-medium tabular-nums">{formatPurchaseOrderMoney(draftLineTotal(line))}</span>
            <button
              type="button"
              aria-label={`Remove line ${index + 1}`}
              className="grid size-9 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-destructive wt-focus-ring"
              onClick={() => onRemove(line.id)}
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        ))}
      </div> : <p className="px-4 py-10 text-center text-sm text-muted-foreground">No lines yet. Click &quot;Add Line&quot; to add items.</p>}
      <footer className="flex items-center justify-end gap-3 border-t border-border px-4 py-3 text-sm">
        <span className="text-muted-foreground">Subtotal</span>
        <span className="font-semibold tabular-nums" aria-live="polite">
          {formatPurchaseOrderMoney(lines.reduce((sum, line) => sum + draftLineTotal(line), 0))}
        </span>
      </footer>
    </section>
  );
}
