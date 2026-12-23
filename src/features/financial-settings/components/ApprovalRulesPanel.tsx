import { SettingsNumber } from "./SettingsFields";
import type { ApprovalRules } from "../financial-settings.types";

export function ApprovalRulesPanel({
  value,
  onChange,
}: {
  value: ApprovalRules;
  onChange: (value: ApprovalRules) => void;
}) {
  return (
    <section className="wt-surface">
      <header className="space-y-1 border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">Approval Thresholds</h2>
        <p className="text-xs text-muted-foreground">
          Configure when financial documents require additional approval.
        </p>
      </header>
      <div className="grid gap-5 p-4 md:grid-cols-2">
        <SettingsNumber
          label="Estimate Approval Threshold"
          value={value.estimateThreshold}
          step={0.01}
          help="Estimates above this amount require executive approval."
          onChange={(estimateThreshold) =>
            onChange({ ...value, estimateThreshold })
          }
        />
        <SettingsNumber
          label="Invoice Discount Approval Threshold (%)"
          value={value.invoiceDiscountThreshold}
          max={100}
          step={0.01}
          onChange={(invoiceDiscountThreshold) =>
            onChange({ ...value, invoiceDiscountThreshold })
          }
        />
        <SettingsNumber
          label="Credit Memo Approval Threshold"
          value={value.creditMemoThreshold}
          step={0.01}
          onChange={(creditMemoThreshold) =>
            onChange({ ...value, creditMemoThreshold })
          }
        />
      </div>
    </section>
  );
}
