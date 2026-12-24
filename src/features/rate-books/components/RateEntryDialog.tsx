"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import type { AssetOption, RateEntry } from "../rate-books.types";
import { invalidWindow } from "../rate-books.utils";
import { EffectiveFields } from "./RateFormFields";
import { LaborRateFields } from "./LaborRateFields";
import {
  EquipmentRateFields,
  TravelRateFields,
  MaterialRateFields,
} from "./OtherRateFields";

export function RateEntryDialog({
  entry,
  editing,
  assets,
  onClose,
  onSave,
}: {
  entry: RateEntry;
  editing: boolean;
  assets: AssetOption[];
  onClose: () => void;
  onSave: (entry: RateEntry) => void;
}) {
  const [value, setValue] = useState(entry);
  const [error, setError] = useState("");
  const update = <K extends keyof RateEntry>(key: K, next: RateEntry[K]) =>
    setValue((p) => ({ ...p, [key]: next }));
  const label =
    value.kind === "materials" ? "pricing rule" : `${value.kind} rate`;
  const fields = { value, update };
  return (
    <FormDialog
      title={`${editing ? "Edit" : "Add"} ${label}`}
      onClose={onClose}
      className={
        value.kind === "labor"
          ? "max-w-2xl"
          : value.kind === "equipment"
            ? "max-w-xl"
            : "max-w-lg"
      }
    >
      <form
        className="mt-5 space-y-5"
        onSubmit={(e) => {
          e.preventDefault();
          if (value.kind !== "materials" && !value.name.trim())
            return setError("Enter a rate name.");
          if (invalidWindow(value.effectiveFrom, value.effectiveTo))
            return setError("Effective to must not precede effective from.");
          onSave({
            ...value,
            name: value.name.trim(),
            category: value.category.trim(),
            unit: value.unit.trim(),
          });
        }}
      >
        {value.kind === "labor" && <LaborRateFields {...fields} />}
        {value.kind === "equipment" && (
          <EquipmentRateFields {...fields} assets={assets} />
        )}
        {value.kind === "travel" && <TravelRateFields {...fields} />}
        {value.kind === "materials" && <MaterialRateFields {...fields} />}
        <EffectiveFields
          value={value}
          onChange={(next) => setValue((p) => ({ ...p, ...next }))}
        />
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button type="button" className={recordOutline} onClick={onClose}>
            Cancel
          </button>
          <Button className="text-sm" type="submit">
            {editing
              ? "Save changes"
              : value.kind === "materials"
                ? "Add rule"
                : "Add rate"}
          </Button>
        </div>
      </form>
    </FormDialog>
  );
}
