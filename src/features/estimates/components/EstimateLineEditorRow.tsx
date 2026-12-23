import { Trash2 } from "lucide-react";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { EstimateLineDraft } from "../estimates.types";
import {
  estimateLineExtension,
  formatEstimateMoney,
  updateEstimateLine,
} from "../estimates.utils";

export function EstimateLineEditorRow({
  line,
  disabled,
  onChange,
  onRemove,
}: {
  line: EstimateLineDraft;
  disabled: boolean;
  onChange: (next: EstimateLineDraft) => void;
  onRemove: () => void;
}) {
  const fields = [
    {
      key: "description",
      label: "Description",
      placeholder: "Describe this line",
      numeric: false,
      width: "min-w-48",
    },
    { key: "quantity", label: "Qty", numeric: true, width: "w-20" },
    { key: "unit", label: "Unit", numeric: false, width: "w-24" },
    {
      key: "unitCost",
      label: "Unit cost",
      placeholder: "0.00",
      numeric: true,
      width: "w-28",
    },
    {
      key: "markupPercent",
      label: "Markup %",
      placeholder: "0",
      numeric: true,
      width: "w-24",
    },
    {
      key: "unitPrice",
      label: "Unit price",
      placeholder: "0.00",
      numeric: true,
      width: "w-28",
    },
  ] as const;

  return (
    <tr className="border-t border-border/60">
      {fields.map((field) => (
        <td key={field.key} className={`px-2 py-2 ${field.width}`}>
          <input
            aria-label={field.label}
            type={field.numeric ? "number" : "text"}
            step={field.numeric ? "any" : undefined}
            min={
              field.numeric
                ? field.key === "markupPercent"
                  ? -100
                  : 0
                : undefined
            }
            required={
              field.key === "description" ||
              field.key === "quantity" ||
              field.key === "unit"
            }
            placeholder={"placeholder" in field ? field.placeholder : undefined}
            value={line[field.key]}
            disabled={disabled}
            onChange={(event) =>
              onChange(updateEstimateLine(line, field.key, event.target.value))
            }
            className={`${compactField} h-8 w-full min-w-0 px-2 text-xs ${field.numeric ? "text-right" : ""}`}
          />
        </td>
      ))}
      <td className="whitespace-nowrap px-3 py-2 text-right text-xs font-medium tabular-nums">
        {formatEstimateMoney(estimateLineExtension(line))}
      </td>
      <td className="px-2 py-2 text-right">
        <button
          type="button"
          disabled={disabled}
          aria-label="Remove line"
          className="rounded p-2 text-muted-foreground hover:text-destructive wt-focus-ring"
          onClick={onRemove}
        >
          <Trash2 className="size-4" />
        </button>
      </td>
    </tr>
  );
}
