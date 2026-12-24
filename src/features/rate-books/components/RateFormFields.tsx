"use client";
import { SettingsField } from "@/components/ui/SettingsField";
import { Switch } from "@/components/ui/Switch";
import { compactField } from "@/components/ui/WorkspaceTable";
import { SelectField } from "@/components/ui/SelectField";
import type { EffectiveWindow, RateEntry } from "../rate-books.types";

export function EffectiveFields({
  value,
  onChange,
  activeLabel = "Active",
  disabled = false,
}: {
  value: EffectiveWindow;
  onChange: (value: EffectiveWindow) => void;
  activeLabel?: string;
  disabled?: boolean;
}) {
  return (
    <div className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        <SettingsField label="Effective from">
          <input
            aria-label="Effective from"
            type="date"
            className={`${compactField} w-full min-w-0`}
            value={value.effectiveFrom}
            onChange={(e) =>
              onChange({
                effectiveFrom: e.target.value,
                effectiveTo: value.effectiveTo,
                active: value.active,
              })
            }
          />
        </SettingsField>
        <SettingsField label="Effective to">
          <input
            aria-label="Effective to"
            type="date"
            className={`${compactField} w-full min-w-0`}
            min={value.effectiveFrom || undefined}
            value={value.effectiveTo}
            onChange={(e) =>
              onChange({
                effectiveFrom: value.effectiveFrom,
                effectiveTo: e.target.value,
                active: value.active,
              })
            }
          />
        </SettingsField>
      </div>
      <div className="flex items-center justify-between rounded-lg border border-border px-3 py-2 text-sm">
        <span>{activeLabel}</span>
        <Switch
          aria-label={activeLabel}
          disabled={disabled}
          checked={value.active && !disabled}
          onCheckedChange={(active) =>
            onChange({
              effectiveFrom: value.effectiveFrom,
              effectiveTo: value.effectiveTo,
              active,
            })
          }
        />
      </div>
    </div>
  );
}
type Keys<T> = {
  [K in keyof RateEntry]: RateEntry[K] extends T ? K : never;
}[keyof RateEntry];
export type RateUpdate = <K extends keyof RateEntry>(
  key: K,
  value: RateEntry[K],
) => void;
export interface RateFieldsProps {
  value: RateEntry;
  update: RateUpdate;
}
export function NumberField({
  value,
  update,
  field,
  label,
}: RateFieldsProps & { field: Keys<number>; label: string }) {
  return (
    <SettingsField label={label}>
      <input
        type="number"
        required
        min={0}
        step="0.01"
        className={`${compactField} w-full min-w-0`}
        defaultValue={value[field]}
        onChange={(e) => update(field, e.target.valueAsNumber || 0)}
      />
    </SettingsField>
  );
}
export function TextField({
  value,
  update,
  field,
  label,
  placeholder,
  required,
}: RateFieldsProps & {
  field: Exclude<Keys<string>, "kind">;
  label: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <SettingsField label={label}>
      <input
        className={`${compactField} w-full min-w-0`}
        required={required}
        placeholder={placeholder}
        value={value[field]}
        onChange={(e) => update(field, e.target.value)}
      />
    </SettingsField>
  );
}
export function ChoiceField({
  value,
  update,
  field,
  label,
  choices,
}: RateFieldsProps & {
  field: Exclude<Keys<string>, "kind">;
  label: string;
  choices: readonly string[];
}) {
  return (
    <SettingsField label={label}>
      <SelectField
        aria-label={label}
        value={value[field]}
        onChange={(e) => update(field, e.target.value)}
      >
        {choices.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </SelectField>
    </SettingsField>
  );
}
