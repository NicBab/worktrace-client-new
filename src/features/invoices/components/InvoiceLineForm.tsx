import { useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SelectField } from "@/components/ui/SelectField";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SectionCard, compactField } from "@/components/ui/WorkspaceTable";
import {
  invoiceLineSourceLabels,
  validateInvoiceLine,
} from "../invoices.utils";

export function InvoiceLineForm({
  onCancel,
  onPreview,
}: {
  onCancel: () => void;
  onPreview: () => void;
}) {
  const [error, setError] = useState("");
  const labelClass = "block min-w-0 space-y-1.5 text-xs font-medium";
  const inputClass = `${compactField} block w-full min-w-0`;
  return (
    <SectionCard title="Add Line">
      <form
        className="grid gap-3 p-4 md:grid-cols-5"
        onChange={() => setError("")}
        onSubmit={(event) => {
          event.preventDefault();
          const issue = validateInvoiceLine(new FormData(event.currentTarget));
          if (issue) {
            setError(issue);
            return;
          }
          onPreview();
        }}
      >
        <label className={labelClass}>
          <span>Type</span>
          <SelectField name="sourceType" defaultValue="manual">
            {Object.entries(invoiceLineSourceLabels).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </SelectField>
        </label>
        <label className={`${labelClass} md:col-span-2`}>
          <span>Description *</span>
          <input name="description" required className={inputClass} />
        </label>
        <label className={labelClass}>
          <span>Qty</span>
          <input
            type="number"
            name="quantity"
            step="any"
            min="0"
            defaultValue="1"
            required
            className={inputClass}
          />
        </label>
        <label className={labelClass}>
          <span>Unit Price</span>
          <input
            type="number"
            name="unitPrice"
            min="0"
            step="0.01"
            defaultValue="0"
            required
            className={inputClass}
          />
        </label>
        {error && (
          <p role="alert" className="text-xs text-destructive md:col-span-5">
            {error}
          </p>
        )}
        <div className="flex flex-wrap gap-2 md:col-span-5">
          <Button type="submit" className="gap-2 text-sm">
            <Plus className="size-4" /> Add
          </Button>
          <button type="button" className={recordOutline} onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </SectionCard>
  );
}
