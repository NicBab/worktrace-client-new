import { SelectField } from "@/components/ui/SelectField";
import { compactField, SectionCard } from "@/components/ui/WorkspaceTable";
import { SettingsField, SettingsNumber } from "./SettingsFields";
import type { GeneralSettings } from "../financial-settings.types";

export function GeneralSettingsPanel({
  value,
  onChange,
}: {
  value: GeneralSettings;
  onChange: (value: GeneralSettings) => void;
}) {
  function update<K extends keyof GeneralSettings>(
    key: K,
    next: GeneralSettings[K],
  ) {
    onChange({ ...value, [key]: next });
  }
  return (
    <SectionCard title="General Financial Configuration">
      <div className="grid gap-5 p-4 md:grid-cols-2">
        <SettingsField label="Default Currency">
          <input
            className={compactField + " block w-full min-w-0"}
            value={value.currency}
            maxLength={3}
            onChange={(e) => update("currency", e.target.value.toUpperCase())}
          />
        </SettingsField>
        <SettingsNumber
          label="Fiscal Year Start Month"
          value={value.fiscalYearStartMonth}
          min={1}
          max={12}
          onChange={(v) => update("fiscalYearStartMonth", v)}
        />
        <SettingsField label="Default Billing Method">
          <SelectField
            value={value.billingMethod}
            onChange={(e) => update("billingMethod", e.target.value)}
          >
            <option value="time_and_material">Time &amp; Material</option>
            <option value="fixed_price">Fixed Price</option>
            <option value="milestone">Milestone</option>
            <option value="progress">Progress</option>
            <option value="cost_plus">Cost Plus</option>
            <option value="not_to_exceed">Not to Exceed</option>
          </SelectField>
        </SettingsField>
        <SettingsField label="Default Tax Behavior">
          <SelectField
            value={value.taxBehavior}
            onChange={(e) => update("taxBehavior", e.target.value)}
          >
            <option value="exclusive">Exclusive</option>
            <option value="inclusive">Inclusive</option>
          </SelectField>
        </SettingsField>
        <SettingsNumber
          label="Default Estimate Expiration (days)"
          value={value.estimateExpiration}
          max={36500}
          onChange={(v) => update("estimateExpiration", v)}
        />
        <SettingsNumber
          label="Negative Margin Warning Threshold (%)"
          value={value.marginThreshold}
          max={100}
          step={0.01}
          onChange={(v) => update("marginThreshold", v)}
        />
      </div>
    </SectionCard>
  );
}
