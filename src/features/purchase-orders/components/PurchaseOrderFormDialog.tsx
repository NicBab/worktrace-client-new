"use client";

import { useId, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { SelectField } from "@/components/ui/SelectField";
import { compactField } from "@/components/ui/WorkspaceTable";
import { field, outline } from "@/components/ui/ReportEditorUI";
import type {
  PurchaseOrderLineDraft,
  PurchaseOrderOption,
} from "@/features/purchase-orders/purchase-orders.types";
import { PurchaseOrderItems } from "./PurchaseOrderItems";

export function PurchaseOrderFormDialog({
  onClose,
  vendors = [],
  jobs = [],
  items = [],
}: {
  onClose: () => void;
  vendors?: readonly PurchaseOrderOption[];
  jobs?: readonly PurchaseOrderOption[];
  items?: readonly PurchaseOrderOption[];
}) {
  const id = useId();
  const nextId = useRef(1);
  const [vendor, setVendor] = useState("");
  const [lines, setLines] = useState<PurchaseOrderLineDraft[]>([
    { id: 0, itemId: "", quantity: "1", unitCost: "0" },
  ]);
  const [status, setStatus] = useState("");
  const subtotal = lines.reduce(
    (sum, line) =>
      sum +
      Math.max(0, Number(line.quantity) || 0) *
        Math.max(0, Number(line.unitCost) || 0),
    0,
  );
  const formattedSubtotal = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: Number.isInteger(subtotal) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(subtotal);

  return (
    <FormDialog
      title="New Purchase Order"
      description="Submitted to the office for acceptance — you can track it below."
      onClose={onClose}
      className="max-w-2xl"
    >
      <form
        className="mt-5 flex flex-col gap-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (!vendor) {
            setStatus(
              vendors.length
                ? "Select a vendor."
                : "Vendor data is not connected yet. No purchase order was submitted.",
            );
            return;
          }
          if (!lines.length || lines.some((line) => !line.itemId)) {
            setStatus(
              items.length
                ? "Select an item for each line."
                : "Inventory data is not connected yet. No purchase order was submitted.",
            );
            return;
          }
          setStatus(
            "Purchase order submission is not connected yet. No purchase order was submitted.",
          );
        }}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <label
              htmlFor={`${id}-vendor`}
              className="block text-sm font-medium"
            >
              Vendor *
            </label>
            <SelectField
              id={`${id}-vendor`}
              value={vendor}
              onChange={(event) => {
                setVendor(event.target.value);
                setStatus("");
              }}
              className={!vendor ? "text-muted-foreground" : ""}
            >
              <option value="" disabled>
                Select vendor
              </option>
              {vendors.length ? (
                vendors.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))
              ) : (
                <option disabled>Vendor data is not connected yet.</option>
              )}
            </SelectField>
          </div>
          <div className="min-w-0 space-y-2">
            <label htmlFor={`${id}-job`} className="block text-sm font-medium">
              Job
            </label>
            <SelectField id={`${id}-job`} defaultValue="">
              <option value="">General expense</option>
              {jobs.length ? (
                jobs.map((option) => (
                  <option key={option.id} value={option.id}>
                    {option.label}
                  </option>
                ))
              ) : (
                <option disabled>Job data is not connected yet.</option>
              )}
            </SelectField>
          </div>
          <div className="min-w-0 space-y-2">
            <label
              htmlFor={`${id}-needed`}
              className="block text-sm font-medium"
            >
              Needed By
            </label>
            <input
              id={`${id}-needed`}
              type="date"
              className={`${compactField} w-full min-w-0`}
              style={{ width: "100%", minWidth: 0, display: "block" }}
            />
          </div>
        </div>
        <PurchaseOrderItems
          lines={lines}
          items={items}
          onAdd={() => {
            const newLine = {
              id: nextId.current++,
              itemId: "",
              quantity: "1",
              unitCost: "0",
            };
            setLines((previous) => [...previous, newLine]);
            setStatus("");
          }}
          onChange={(line) => {
            setLines((previous) =>
              previous.map((old) => (old.id === line.id ? line : old)),
            );
            setStatus("");
          }}
          onRemove={(lineId) => {
            setLines((previous) =>
              previous.filter((line) => line.id !== lineId),
            );
            setStatus("");
          }}
        />
        <div className="space-y-2">
          <label htmlFor={`${id}-notes`} className="block text-sm font-medium">
            Notes
          </label>
          <textarea
            id={`${id}-notes`}
            rows={2}
            placeholder="Why it's needed, delivery instructions..."
            className={`${field} block min-h-16 placeholder:text-muted-foreground wt-focus-ring`}
          />
        </div>
        <div
          className="flex items-center justify-end gap-3 text-sm"
          aria-live="polite"
        >
          <span className="text-muted-foreground">Subtotal</span>
          <span className="font-semibold tabular-nums">
            {formattedSubtotal}
          </span>
        </div>
        {status && (
          <p role="status" className="text-xs text-muted-foreground">
            {status}
          </p>
        )}
        <footer className="flex flex-wrap justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className={`${outline} h-9 px-4 wt-focus-ring`}
          >
            Cancel
          </button>
          <Button type="submit" className="h-9 text-sm">
            Submit to Office
          </Button>
        </footer>
      </form>
    </FormDialog>
  );
}
