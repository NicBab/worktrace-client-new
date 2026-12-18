"use client";

import { useId, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { SelectField } from "@/components/ui/SelectField";
import { field, outline } from "@/components/ui/ReportEditorUI";
import type { OpenToolCheckout } from "@/features/tool-checkout/tool-checkout.types";

const conditions = ["Good", "Fair", "Damaged", "Lost"] as const;

export function ToolReturnDialog({
  checkout,
  onClose,
}: {
  checkout: OpenToolCheckout;
  onClose: () => void;
}) {
  const id = useId();
  const [status, setStatus] = useState("");
  return (
    <FormDialog title="Return tool" className="max-w-sm" onClose={onClose}>
      <form
        className="mt-4 space-y-3"
        onSubmit={(event) => {
          event.preventDefault();
          setStatus("Tool return is not connected yet. No tool was returned.");
        }}
      >
        <p className="text-sm">
          <span className="font-mono text-xs text-primary">
            {checkout.assetNumber}
          </span>{" "}
          · {checkout.assetName}
        </p>
        <div className="space-y-1">
          <label
            htmlFor={`${id}-condition`}
            className="block text-xs font-medium"
          >
            Condition
          </label>
          <SelectField id={`${id}-condition`} defaultValue="Good">
            {conditions.map((condition) => (
              <option key={condition}>{condition}</option>
            ))}
          </SelectField>
        </div>
        <div className="space-y-1">
          <label htmlFor={`${id}-notes`} className="block text-xs font-medium">
            Notes
          </label>
          <textarea
            id={`${id}-notes`}
            rows={2}
            className={`${field} block wt-focus-ring`}
          />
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
            Confirm return
          </Button>
        </footer>
      </form>
    </FormDialog>
  );
}
