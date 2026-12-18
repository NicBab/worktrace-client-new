"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { compactField } from "@/components/ui/WorkspaceTable";
import type {
  InventoryItem,
  InventoryTransactionMode,
  InventoryWarehouseOption,
} from "../inventory.types";

const titles: Record<InventoryTransactionMode, string> = {
  receive: "Receive Inventory",
  issue: "Issue Inventory",
  transfer: "Transfer Inventory",
  adjustment: "Adjust / Cycle Count",
};

const issueReasons = ["Field Issue", "Work Order", "Damage", "Scrap", "Other"];
const adjustmentReasons = [
  "Cycle Count",
  "Correction",
  "Found Stock",
  "Damage",
  "Theft/Loss",
  "Other",
];

const inputClassName = `${compactField} w-full min-w-0`;

function WarehouseSelect({
  label,
  name,
  value,
  warehouses,
  placeholder,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  warehouses: readonly InventoryWarehouseOption[];
  placeholder: string;
  onChange: (id: string) => void;
}) {
  const id = useId();
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <SelectField
        id={id}
        name={name}
        value={value}
        required
        onChange={(event) => onChange(event.target.value)}
        className={value ? "" : "text-muted-foreground"}
      >
        <option value="">{placeholder}</option>
        {warehouses.map((warehouse) => (
          <option key={warehouse.id} value={warehouse.id}>
            {warehouse.name}
          </option>
        ))}
      </SelectField>
    </div>
  );
}

export function InventoryTransactionDialog({
  mode,
  item,
  warehouses,
  onClose,
}: {
  mode: InventoryTransactionMode;
  item: InventoryItem;
  warehouses: readonly InventoryWarehouseOption[];
  onClose: () => void;
}) {
  const id = useId();
  const [warehouseId, setWarehouseId] = useState(warehouses[0]?.id ?? "");
  const [destinationId, setDestinationId] = useState("");
  const [reason, setReason] = useState("");
  const [status, setStatus] = useState<{
    message: string;
    error: boolean;
  } | null>(null);
  const transfer = mode === "transfer";
  const adjustment = mode === "adjustment";
  const priced = mode === "receive" || mode === "issue";
  const reasons = mode === "issue" ? issueReasons : adjustmentReasons;

  return (
    <FormDialog title={titles[mode]} className="max-w-md" onClose={onClose}>
      <form
        className="mt-5 space-y-4"
        onChange={() => setStatus(null)}
        onSubmit={(event) => {
          event.preventDefault();
          if (
            !warehouses.some((warehouse) => warehouse.id === warehouseId) ||
            (transfer &&
              (warehouseId === destinationId ||
                !warehouses.some(
                  (warehouse) => warehouse.id === destinationId,
                )))
          ) {
            setStatus({
              message: transfer
                ? "Select different source and destination warehouses."
                : "Select a warehouse.",
              error: true,
            });
            return;
          }
          setStatus({
            message:
              "Development preview — no inventory transaction has been recorded.",
            error: false,
          });
        }}
      >
        <div className="space-y-1 rounded-lg bg-card p-3 text-sm">
          <p className="text-muted-foreground">{item.itemNumber}</p>
          <p className="font-medium">{item.name}</p>
          <p className="text-xs text-muted-foreground">
            On Hand: {item.onHand} {item.unitOfMeasure} · Available:{" "}
            {item.available}
          </p>
        </div>

        {!adjustment && (
          <label className="block space-y-2">
            <span className="block text-sm font-medium">Quantity *</span>
            <input
              name="quantity"
              type="number"
              min="0.01"
              step="0.01"
              defaultValue={1}
              required
              className={inputClassName}
            />
          </label>
        )}

        <WarehouseSelect
          label={transfer ? "From Warehouse" : "Warehouse"}
          name={transfer ? "fromWarehouseId" : "warehouseId"}
          value={warehouseId}
          warehouses={warehouses}
          placeholder={transfer ? "Select" : "Select warehouse"}
          onChange={(selectedId) => {
            setWarehouseId(selectedId);
            if (selectedId === destinationId) setDestinationId("");
          }}
        />

        {transfer && (
          <WarehouseSelect
            label="To Warehouse"
            name="toWarehouseId"
            value={destinationId}
            warehouses={warehouses.filter(
              (warehouse) => warehouse.id !== warehouseId,
            )}
            placeholder="Select"
            onChange={setDestinationId}
          />
        )}

        {adjustment && (
          <label className="block space-y-2">
            <span className="block text-sm font-medium">
              New Quantity On Hand
            </span>
            <input
              name="newQuantity"
              type="number"
              min="0"
              step="0.01"
              defaultValue={item.onHand}
              required
              className={inputClassName}
            />
          </label>
        )}

        {priced && (
          <label className="block space-y-2">
            <span className="block text-sm font-medium">Unit Cost ($)</span>
            <input
              name="unitCost"
              type="number"
              min="0"
              step="0.01"
              defaultValue={item.standardCost}
              className={inputClassName}
            />
          </label>
        )}

        {mode === "receive" && item.trackLot && (
          <label className="block space-y-2">
            <span className="block text-sm font-medium">Lot Number</span>
            <input name="lotNumber" className={inputClassName} />
          </label>
        )}

        {(mode === "issue" || adjustment) && (
          <div className="space-y-2">
            <label
              htmlFor={`${id}-reason`}
              className="block text-sm font-medium"
            >
              Reason
            </label>
            <SelectField
              id={`${id}-reason`}
              name="reason"
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              className={reason ? "" : "text-muted-foreground"}
            >
              <option value="">Select reason</option>
              {reasons.map((reason) => (
                <option key={reason} value={reason}>
                  {reason}
                </option>
              ))}
            </SelectField>
          </div>
        )}

        <label className="block space-y-2">
          <span className="block text-sm font-medium">Notes</span>
          <textarea
            name="notes"
            rows={2}
            className="min-h-16 w-full min-w-0 rounded-lg border border-input bg-background px-3 py-2 text-sm wt-focus-ring"
          />
        </label>

        {status && (
          <p
            role={status.error ? "alert" : "status"}
            className={`text-xs ${status.error ? "text-destructive" : "text-muted-foreground"}`}
          >
            {status.message}
          </p>
        )}

        <footer className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            className={`${recordOutline} px-4`}
            onClick={onClose}
          >
            Cancel
          </button>
          <Button type="submit" className="text-sm">
            {titles[mode]}
          </Button>
        </footer>
      </form>
    </FormDialog>
  );
}
