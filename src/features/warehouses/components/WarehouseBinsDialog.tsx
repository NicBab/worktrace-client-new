"use client";

import { useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { compactField } from "@/components/ui/WorkspaceTable";
import type {
  Warehouse,
  WarehouseBin,
  WarehouseBinFields,
} from "../warehouses.types";

const binFields = [
  { key: "aisle", label: "Aisle" },
  { key: "rack", label: "Rack" },
  { key: "shelf", label: "Shelf" },
  { key: "bin", label: "Bin" },
] as const;

export function getFullBinCode(fields: WarehouseBinFields) {
  return binFields
    .map(({ key }) => fields[key].trim())
    .filter(Boolean)
    .join("-");
}

export function WarehouseBinsDialog({
  warehouse,
  bins,
  onClose,
}: {
  warehouse: Warehouse;
  bins: readonly WarehouseBin[];
  onClose: () => void;
}) {
  const [form, setForm] = useState<WarehouseBinFields>({
    aisle: "",
    rack: "",
    shelf: "",
    bin: "",
    capacity: "",
  });
  const [message, setMessage] = useState<string | null>(null);
  const code = getFullBinCode(form);

  function setField(key: keyof WarehouseBinFields, value: string) {
    setForm((previous) => ({ ...previous, [key]: value }));
    setMessage(null);
  }

  return (
    <FormDialog
      title={`Bin Locations — ${warehouse.name}`}
      className="max-w-lg"
      onClose={onClose}
    >
      <div className="mt-4 space-y-4">
        <form
          className="space-y-4 rounded-lg border border-border p-3"
          onSubmit={(event) => {
            event.preventDefault();
            if (!code) return;
            setMessage(
              "Development preview — no bin location has been created.",
            );
          }}
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {binFields.map(({ key, label }) => (
              <label key={key} className="block min-w-0 space-y-1.5">
                <span className="block text-xs font-medium">{label}</span>
                <input
                  name={key}
                  value={form[key]}
                  onChange={(event) => setField(key, event.target.value)}
                  className={`${compactField} w-full min-w-0`}
                />
              </label>
            ))}
          </div>
          <div className="flex flex-wrap items-end gap-2 sm:flex-nowrap">
            <label className="block min-w-24 flex-1 space-y-1.5">
              <span className="block text-xs font-medium">Capacity</span>
              <input
                name="capacity"
                type="number"
                min="0"
                step="any"
                value={form.capacity}
                onChange={(event) => setField("capacity", event.target.value)}
                className={`${compactField} w-full min-w-0`}
              />
            </label>
            <p className="min-w-0 flex-1 break-words px-2 py-2 text-xs text-muted-foreground">
              Code:{" "}
              <span className="font-mono text-foreground">{code || "—"}</span>
            </p>
            <Button type="submit" className="gap-2 text-xs" disabled={!code}>
              <Plus className="size-4" />
              Add
            </Button>
          </div>
        </form>
        <div className="max-h-64 space-y-1.5 overflow-y-auto">
          {bins.length ? (
            bins.map((bin) => (
              <div
                key={bin.id}
                className="flex items-center justify-between gap-2 rounded-md border border-border px-3 py-2 text-sm"
              >
                <div className="min-w-0 break-words">
                  <span className="font-mono font-medium">
                    {bin.fullBinCode}
                  </span>
                  {bin.capacity !== undefined && (
                    <span className="ml-2 text-xs text-muted-foreground">
                      Cap: {bin.capacity}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  aria-label={`Delete bin ${bin.fullBinCode}`}
                  className="text-muted-foreground hover:text-destructive wt-focus-ring"
                  onClick={() =>
                    setMessage(
                      "Development preview — no bin location has been deleted.",
                    )
                  }
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            ))
          ) : (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No bin locations yet.
            </p>
          )}
        </div>
        {message && (
          <p role="status" className="text-xs text-muted-foreground">
            {message}
          </p>
        )}
        <div className="flex justify-end">
          <button type="button" className={recordOutline} onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </FormDialog>
  );
}
