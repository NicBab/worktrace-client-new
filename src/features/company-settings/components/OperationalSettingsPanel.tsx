import { SettingsField } from "@/components/ui/SettingsField";
import { Switch } from "@/components/ui/Switch";
import { compactField, SectionCard } from "@/components/ui/WorkspaceTable";
import type { OperationalSettings } from "../company-settings.types";

export function OperationalSettingsPanel({
  value,
  onChange,
}: {
  value: OperationalSettings;
  onChange: (value: OperationalSettings) => void;
}) {
  return (
    <SectionCard title="Operational defaults">
      <div className="space-y-5 p-4">
        <div className="grid gap-5 md:grid-cols-2">
          {(
            [
              { key: "workdayStart", label: "Standard workday start" },
              { key: "workdayEnd", label: "Standard workday end" },
            ] as const
          ).map(({ key, label }) => (
            <SettingsField key={key} label={label}>
              <input
                type="time"
                value={value[key]}
                className={compactField + " block w-full min-w-0"}
                style={{ width: "100%", minWidth: 0 }}
                onChange={(event) =>
                  onChange({ ...value, [key]: event.target.value })
                }
              />
            </SettingsField>
          ))}
        </div>
        <div className="space-y-3">
          {(
            [
              {
                key: "requireCustomerSignature",
                label: "Require customer signature",
                description: "Require customer signature on completed work.",
              },
              {
                key: "requireSupervisorApproval",
                label: "Require supervisor approval",
                description:
                  "Field supervisor must approve before closing a work order.",
              },
            ] as const
          ).map(({ key, label, description }) => (
            <div key={key} className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-muted-foreground">{description}</p>
              </div>
              <Switch
                aria-label={label}
                checked={value[key]}
                onCheckedChange={(checked) =>
                  onChange({ ...value, [key]: checked })
                }
              />
            </div>
          ))}
        </div>
      </div>
    </SectionCard>
  );
}
