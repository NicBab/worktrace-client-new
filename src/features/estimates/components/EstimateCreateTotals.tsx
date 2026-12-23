import { compactField, SectionCard } from "@/components/ui/WorkspaceTable";
import type { EstimateAdjustments, EstimateTotals } from "../estimates.types";
import { formatEstimateMoney } from "../estimates.utils";

export function EstimateCreateTotals({
  adjustments,
  totals,
  disabled,
  onChange,
}: {
  adjustments: EstimateAdjustments;
  totals: EstimateTotals;
  disabled: boolean;
  onChange: (key: keyof EstimateAdjustments, value: string) => void;
}) {
  const fields = [
    { key: "contingency", label: "Contingency %", placeholder: "0" },
    { key: "discount", label: "Discount", placeholder: "0.00" },
    { key: "taxRate", label: "Tax rate %", placeholder: "0" },
  ] as const;

  const rows = [
    ["Line items", formatEstimateMoney(totals.lineTotal ?? 0)],
    ...(totals.contingency
      ? [["Contingency", formatEstimateMoney(totals.contingency)]]
      : []),
    ["Subtotal", formatEstimateMoney(totals.subtotal)],
    ...(totals.discount
      ? [["Discount", `-${formatEstimateMoney(totals.discount)}`]]
      : []),
    ...(totals.tax ? [["Tax", formatEstimateMoney(totals.tax)]] : []),
  ];

  return (
    <SectionCard title="Contingency, tax & totals">
      <div className="grid gap-4 p-4 lg:grid-cols-2">
        <div className="space-y-2">
          <div className="grid gap-3 sm:grid-cols-3">
            {fields.map((field) => (
              <label
                key={field.key}
                className="block min-w-0 space-y-1.5 text-xs font-medium"
              >
                <span>{field.label}</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={adjustments[field.key]}
                  placeholder={field.placeholder}
                  disabled={disabled}
                  onChange={(event) => onChange(field.key, event.target.value)}
                  className={`${compactField} w-full min-w-0`}
                />
              </label>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">
            Applied to labor, parts, equipment and subs.
          </p>
        </div>
        <dl className="space-y-2 rounded-lg border border-border p-3 text-xs">
          {rows.map(([label, value]) => (
            <div key={label} className="flex justify-between gap-3">
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="tabular-nums">{value}</dd>
            </div>
          ))}
          <div className="flex justify-between gap-3 border-t border-border pt-2 text-sm font-semibold">
            <dt>Total</dt>
            <dd>{formatEstimateMoney(totals.total)}</dd>
          </div>
          <div className="flex justify-between gap-3 text-muted-foreground">
            <dt>Estimated cost</dt>
            <dd>{formatEstimateMoney(totals.cost)}</dd>
          </div>
          <div className="flex justify-between gap-3 text-muted-foreground">
            <dt>Expected profit</dt>
            <dd>
              {formatEstimateMoney(totals.profit)} ({totals.margin}%)
            </dd>
          </div>
        </dl>
      </div>
    </SectionCard>
  );
}
