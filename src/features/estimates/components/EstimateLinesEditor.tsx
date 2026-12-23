import { Plus } from "lucide-react";
import { recordOutline } from "@/components/ui/RecordPanel";
import type { EstimateLineDraft, EstimateLineType } from "../estimates.types";
import {
  estimateLineExtension,
  estimateLineGroups,
  formatEstimateMoney,
} from "../estimates.utils";
import { EstimateLineEditorRow } from "./EstimateLineEditorRow";

export function EstimateLinesEditor({
  lines,
  disabled,
  onAdd,
  onChange,
  onRemove,
}: {
  lines: readonly EstimateLineDraft[];
  disabled: boolean;
  onAdd: (type: EstimateLineType, unit: string) => void;
  onChange: (line: EstimateLineDraft) => void;
  onRemove: (id: string) => void;
}) {
  return (
    <div className="space-y-4">
      {estimateLineGroups.map((group) => {
        const rows = lines.filter((line) => line.type === group.type);
        return (
          <section key={group.type} className="wt-surface">
            <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3">
              <div>
                <h2 className="text-sm font-medium">{group.label}</h2>
                <p className="mt-1 text-xs text-muted-foreground">
                  {group.hint}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                {!!rows.length && (
                  <span className="text-xs font-medium tabular-nums">
                    {formatEstimateMoney(
                      rows.reduce(
                        (sum, line) => sum + estimateLineExtension(line),
                        0,
                      ),
                    )}
                  </span>
                )}
                <button
                  type="button"
                  className={`${recordOutline} px-2.5 py-1 text-xs`}
                  disabled={disabled}
                  onClick={() => onAdd(group.type, group.unit)}
                  aria-label={`Add ${group.label.toLowerCase()} line`}
                >
                  <Plus className="size-3.5" /> Add
                </button>
              </div>
            </header>
            {rows.length ? (
              <div className="overflow-x-auto">
                <table className="w-full text-xs">
                  <thead>
                    <tr className="text-muted-foreground">
                      {[
                        "Description",
                        "Qty",
                        "Unit",
                        "Unit cost",
                        "Markup %",
                        "Unit price",
                        "Ext.",
                        "",
                      ].map((heading, index) => (
                        <th
                          key={heading || "actions"}
                          className={`whitespace-nowrap px-2 py-2 font-medium ${[1, 3, 4, 5, 6].includes(index) ? "text-right" : "text-left"}`}
                        >
                          {heading}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((line) => (
                      <EstimateLineEditorRow
                        key={line.id}
                        line={line}
                        disabled={disabled}
                        onChange={onChange}
                        onRemove={() => onRemove(line.id)}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="px-4 py-3 text-xs text-muted-foreground">
                No {group.label.toLowerCase()} lines yet.
              </p>
            )}
          </section>
        );
      })}
    </div>
  );
}
