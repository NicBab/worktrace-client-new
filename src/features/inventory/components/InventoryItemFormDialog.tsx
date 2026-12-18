"use client";

import { useId, useState, type InputHTMLAttributes } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { Switch } from "@/components/ui/Switch";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { InventoryFormOptions, InventoryItem } from "../inventory.types";

const units = [
  "each",
  "ft",
  "in",
  "yd",
  "lb",
  "oz",
  "gal",
  "qt",
  "pt",
  "box",
  "case",
  "pack",
  "roll",
  "set",
  "pair",
  "box of 10",
  "box of 50",
  "box of 100",
];

const trackingFlags = [
  { key: "trackQuantity", label: "Track Qty" },
  { key: "trackSerial", label: "Track Serial" },
  { key: "trackLot", label: "Track Lot" },
  { key: "hasExpiration", label: "Expiration" },
  { key: "hazmat", label: "Hazmat" },
] as const;

const inputClassName = `${compactField} w-full min-w-0 placeholder:text-muted-foreground`;

function ItemInput({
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

function ItemSelect({
  label,
  name,
  defaultValue,
  choices,
  placeholder,
}: {
  label: string;
  name: string;
  defaultValue: string;
  choices: readonly { value: string; label: string }[];
  placeholder?: string;
}) {
  const id = useId();
  const [value, setValue] = useState(defaultValue);

  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <SelectField
        id={id}
        name={name}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        className={value ? "" : "text-muted-foreground"}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {defaultValue &&
          !choices.some((choice) => choice.value === defaultValue) && (
            <option value={defaultValue}>{defaultValue}</option>
          )}
        {choices.map(({ value, label }) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </SelectField>
    </div>
  );
}

export function InventoryItemFormDialog({
  item,
  itemNumber,
  options,
  onClose,
}: {
  item?: InventoryItem;
  itemNumber: string;
  options: InventoryFormOptions;
  onClose: () => void;
}) {
  const [flags, setFlags] = useState({
    trackQuantity: item?.trackQuantity ?? true,
    trackSerial: item?.trackSerial ?? false,
    trackLot: item?.trackLot ?? false,
    hasExpiration: item?.hasExpiration ?? false,
    hazmat: item?.hazmat ?? false,
  });
  const [status, setStatus] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  return (
    <FormDialog
      title={item ? "Edit Item" : "New Inventory Item"}
      className="max-w-2xl"
      onClose={onClose}
    >
      <form
        className="mt-5 space-y-4"
        onChange={() => setStatus(null)}
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          if (
            !String(form.get("itemNumber") ?? "").trim() ||
            !String(form.get("name") ?? "").trim()
          ) {
            setStatus({
              message: "Enter an item number and name.",
              error: true,
            });
            return;
          }
          setStatus({
            message: item
              ? "Development preview — no item changes have been saved."
              : "Development preview — no inventory item has been created.",
            error: false,
          });
        }}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <ItemInput
            label="Item Number *"
            name="itemNumber"
            defaultValue={item?.itemNumber ?? itemNumber}
            required
          />
          <ItemInput
            label="Name *"
            name="name"
            defaultValue={item?.name ?? ""}
            required
          />
        </div>
        <ItemInput
          label="Description"
          name="description"
          defaultValue={item?.description ?? ""}
          placeholder="Short description"
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <ItemSelect
            label="Category"
            name="categoryName"
            defaultValue={item?.categoryName ?? ""}
            placeholder="Select..."
            choices={options.categories.map((category) => ({
              value: category,
              label: category,
            }))}
          />
          <ItemInput
            label="Subcategory"
            name="subcategory"
            defaultValue={item?.subcategory ?? ""}
          />
          <ItemSelect
            label="ABC Class"
            name="abcClassification"
            defaultValue={item?.abcClassification ?? "C"}
            choices={[
              { value: "A", label: "A — High Value" },
              { value: "B", label: "B — Medium Value" },
              { value: "C", label: "C — Low Value" },
            ]}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <ItemInput
            label="Brand"
            name="brand"
            defaultValue={item?.brand ?? ""}
          />
          <ItemInput
            label="Model"
            name="model"
            defaultValue={item?.model ?? ""}
          />
          <ItemInput
            label="Manufacturer"
            name="manufacturer"
            defaultValue={item?.manufacturer ?? ""}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <ItemInput
            label="Mfr Part #"
            name="manufacturerPartNumber"
            defaultValue={item?.manufacturerPartNumber ?? ""}
          />
          <ItemInput
            label="Vendor Part #"
            name="vendorPartNumber"
            defaultValue={item?.vendorPartNumber ?? ""}
          />
          <ItemInput label="UPC" name="upc" defaultValue={item?.upc ?? ""} />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <ItemSelect
            label="UoM"
            name="unitOfMeasure"
            defaultValue={item?.unitOfMeasure ?? "each"}
            choices={units.map((unit) => ({ value: unit, label: unit }))}
          />
          <ItemInput
            label="Std Cost ($)"
            name="standardCost"
            type="number"
            min="0"
            step="0.01"
            defaultValue={item?.standardCost ?? 0}
          />
          <ItemSelect
            label="Preferred Vendor"
            name="preferredVendorName"
            defaultValue={item?.preferredVendorName ?? ""}
            placeholder="None"
            choices={options.vendors.map((vendor) => ({
              value: vendor,
              label: vendor,
            }))}
          />
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <ItemInput
            label="Reorder Pt"
            name="reorderPoint"
            type="number"
            min="0"
            step="0.01"
            defaultValue={item?.reorderPoint ?? 0}
          />
          <ItemInput
            label="Min Stock"
            name="minimumStock"
            type="number"
            min="0"
            step="0.01"
            defaultValue={item?.minimumStock ?? 0}
          />
          <ItemInput
            label="Max Stock"
            name="maximumStock"
            type="number"
            min="0"
            step="0.01"
            defaultValue={item?.maximumStock ?? 0}
          />
          <ItemInput
            label="Lead Time (days)"
            name="leadTimeDays"
            type="number"
            min="0"
            step="1"
            defaultValue={item?.leadTimeDays ?? 0}
          />
        </div>
        <div
          role="group"
          aria-label="Inventory tracking"
          className="grid grid-cols-2 items-center gap-3 rounded-lg border border-border p-3 sm:grid-cols-5"
        >
          {trackingFlags.map(({ key, label }) => (
            <label
              key={key}
              className="flex min-w-0 items-center gap-2 text-xs"
            >
              <Switch
                aria-label={label}
                checked={flags[key]}
                onCheckedChange={(checked) => {
                  setFlags((previous) => ({ ...previous, [key]: checked }));
                  setStatus(null);
                }}
              />
              {label}
            </label>
          ))}
        </div>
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
            {item ? "Save Changes" : "Create Item"}
          </Button>
        </footer>
      </form>
    </FormDialog>
  );
}
