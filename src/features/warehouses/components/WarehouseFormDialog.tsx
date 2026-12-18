"use client";

import { useId, useState, type InputHTMLAttributes } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { Switch } from "@/components/ui/Switch";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { Warehouse } from "../warehouses.types";
import { warehouseTypes } from "./WarehouseTypeBadge";

const inputClassName = `${compactField} w-full min-w-0 placeholder:text-muted-foreground`;

function WarehouseInput({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="block text-sm font-medium">{label}</span>
      <input {...props} className={inputClassName} />
    </label>
  );
}

export function WarehouseFormDialog({
  warehouse,
  onClose,
}: {
  warehouse?: Warehouse;
  onClose: () => void;
}) {
  const typeId = useId();
  const defaultId = useId();
  const [isDefault, setIsDefault] = useState(warehouse?.isDefault ?? false);
  const [status, setStatus] = useState<{
    message: string;
    error: boolean;
  } | null>(null);
  const currentType = warehouse?.warehouseType || "main";

  return (
    <FormDialog
      title={warehouse ? "Edit Warehouse" : "New Warehouse"}
      className="max-w-lg"
      onClose={onClose}
    >
      <form
        className="mt-5 space-y-4"
        onChange={() => setStatus(null)}
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          if (
            !String(form.get("code") ?? "").trim() ||
            !String(form.get("name") ?? "").trim()
          ) {
            setStatus({
              message: "Enter a warehouse code and name.",
              error: true,
            });
            return;
          }
          setStatus({
            message: warehouse
              ? "Development preview — no warehouse changes have been saved."
              : "Development preview — no warehouse has been created.",
            error: false,
          });
        }}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <WarehouseInput
            label="Code *"
            name="code"
            defaultValue={warehouse?.code ?? ""}
            placeholder="WH-01"
            required
          />
          <WarehouseInput
            label="Name *"
            name="name"
            defaultValue={warehouse?.name ?? ""}
            placeholder="Main Warehouse"
            required
          />
        </div>
        <div className="space-y-2">
          <label htmlFor={typeId} className="block text-sm font-medium">
            Type
          </label>
          <SelectField
            id={typeId}
            name="warehouseType"
            defaultValue={currentType}
          >
            {!warehouseTypes.some(({ value }) => value === currentType) && (
              <option value={currentType}>{currentType}</option>
            )}
            {warehouseTypes.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </SelectField>
        </div>
        <WarehouseInput
          label="Manager"
          name="managerName"
          defaultValue={warehouse?.managerName ?? ""}
        />
        <WarehouseInput
          label="Address"
          name="address"
          defaultValue={warehouse?.address ?? ""}
          placeholder="Street address"
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <WarehouseInput
            label="City"
            name="city"
            defaultValue={warehouse?.city ?? ""}
          />
          <WarehouseInput
            label="State"
            name="state"
            defaultValue={warehouse?.state ?? ""}
          />
          <WarehouseInput
            label="Zip"
            name="zip"
            defaultValue={warehouse?.zip ?? ""}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <WarehouseInput
            label="Phone"
            name="phone"
            type="tel"
            defaultValue={warehouse?.phone ?? ""}
          />
          <WarehouseInput
            label="Hours"
            name="hours"
            defaultValue={warehouse?.hours ?? ""}
            placeholder="M-F 7am-5pm"
          />
        </div>
        <div className="flex items-center gap-2">
          <Switch
            id={defaultId}
            checked={isDefault}
            onCheckedChange={(checked) => {
              setIsDefault(checked);
              setStatus(null);
            }}
          />
          <label
            htmlFor={defaultId}
            className="cursor-pointer text-sm font-medium"
          >
            Default warehouse
          </label>
          <input type="hidden" name="isDefault" value={String(isDefault)} />
        </div>
        <label className="block space-y-2">
          <span className="block text-sm font-medium">Notes</span>
          <textarea
            name="notes"
            rows={2}
            defaultValue={warehouse?.notes ?? ""}
            className="min-h-16 w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm wt-focus-ring"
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
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" className={recordOutline} onClick={onClose}>
            Cancel
          </button>
          <Button type="submit" className="text-sm">
            {warehouse ? "Save Changes" : "Create Warehouse"}
          </Button>
        </div>
      </form>
    </FormDialog>
  );
}
