"use client";

import { Plus, Trash2 } from "lucide-react";
import { SelectField } from "@/components/ui/SelectField";
import { compactField } from "@/components/ui/WorkspaceTable";
import { outline } from "@/components/ui/ReportEditorUI";
import type {
  PurchaseOrderLineDraft,
  PurchaseOrderOption,
} from "@/features/purchase-orders/purchase-orders.types";

export function PurchaseOrderItems({
  lines,
  items,
  onAdd,
  onChange,
  onRemove,
}: {
  lines: readonly PurchaseOrderLineDraft[];
  items: readonly PurchaseOrderOption[];
  onAdd: () => void;
  onChange: (line: PurchaseOrderLineDraft) => void;
  onRemove: (id: number) => void;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium">Items</p>
        <button
          type="button"
          onClick={onAdd}
          className={`${outline} h-8 px-3 py-0 text-xs wt-focus-ring`}
        >
          <Plus className="size-3.5" aria-hidden="true" />
          Add Item
        </button>
      </div>
      {lines.map((line, index) => (
        <div
          key={line.id}
          className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)_36px] items-center gap-2 sm:grid-cols-[minmax(0,1fr)_96px_150px_44px]"
        >
          <div className="col-span-3 min-w-0 sm:col-span-1">
            <SelectField
              aria-label={`Item ${index + 1}`}
              value={line.itemId}
              onChange={(e) => onChange({ ...line, itemId: e.target.value })}
              className={!line.itemId ? "text-muted-foreground" : ""}
            >
              <option value="" disabled>
                Select item
              </option>
              {items.length ? (
                items.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))
              ) : (
                <option disabled>Inventory data is not connected yet.</option>
              )}
            </SelectField>
          </div>
          <input
            aria-label={`Quantity ${index + 1}`}
            type="number"
            inputMode="decimal"
            min="1"
            step="1"
            value={line.quantity}
            onChange={(e) => onChange({ ...line, quantity: e.target.value })}
            className={`${compactField} w-full min-w-0`}
            style={{ width: "100%", minWidth: 0 }}
          />
          <input
            aria-label={`Unit cost ${index + 1}`}
            type="number"
            inputMode="decimal"
            min="0"
            step="0.01"
            value={line.unitCost}
            onChange={(e) => onChange({ ...line, unitCost: e.target.value })}
            className={`${compactField} w-full min-w-0`}
            style={{ width: "100%", minWidth: 0 }}
          />
          <button
            type="button"
            aria-label={`Remove item ${index + 1}`}
            onClick={() => onRemove(line.id)}
            className="grid size-9 place-items-center rounded-md text-muted-foreground hover:bg-accent hover:text-foreground wt-focus-ring"
          >
            <Trash2 className="size-4" aria-hidden="true" />
          </button>
        </div>
      ))}
    </div>
  );
}
