import { Switch } from "@/components/ui/Switch";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import { SettingsNumber } from "./SettingsFields";
import type { BillingDefaults } from "../financial-settings.types";

const switches = [
  ["requireSignedDlr", "Require Signed DLR"],
  ["requireCustomerPo", "Require Customer PO"],
  ["combineDlrsByWorkOrder", "Combine DLRs by Work Order"],
  ["autoEmailApprovedInvoice", "Auto-Email Approved Invoice"],
  ["displayLaborDetail", "Display Labor Detail on Invoices"],
  ["displayEmployeeNames", "Display Employee Names"],
  ["attachDlrPdf", "Attach DLR PDF"],
  ["attachJsaPdf", "Attach JSA PDF"],
] as const;

export function BillingDefaultsPanel({
  value,
  onChange,
}: {
  value: BillingDefaults;
  onChange: (value: BillingDefaults) => void;
}) {
  return (
    <SectionCard title="Billing Defaults">
      <div className="space-y-4 p-4">
        {switches.map(([key, label]) => (
          <div key={key} className="flex items-center justify-between gap-3">
            <span className="text-sm">{label}</span>
            <Switch
              aria-label={label}
              checked={value[key]}
              onCheckedChange={(checked) =>
                onChange({ ...value, [key]: checked })
              }
            />
          </div>
        ))}
        <div className="grid gap-4 pt-2 md:grid-cols-2">
          <SettingsNumber
            label="Labor Rounding (minutes)"
            value={value.laborRounding}
            max={1440}
            onChange={(laborRounding) => onChange({ ...value, laborRounding })}
          />
          <SettingsNumber
            label="Minimum Billable Minutes"
            value={value.minimumBillable}
            max={1440}
            onChange={(minimumBillable) =>
              onChange({ ...value, minimumBillable })
            }
          />
        </div>
      </div>
    </SectionCard>
  );
}
