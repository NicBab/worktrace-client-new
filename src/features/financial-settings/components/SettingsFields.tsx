import type { ReactNode } from "react";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { NumberValue } from "../financial-settings.types";

export function SettingsField({
  label,
  children,
  help,
}: {
  label: string;
  children: ReactNode;
  help?: string;
}) {
  return (
    <label className="block min-w-0 space-y-1.5 text-sm">
      <span>{label}</span>
      {children}
      {help && (
        <span className="block text-xs text-muted-foreground">{help}</span>
      )}
    </label>
  );
}

export function SettingsNumber({
  label,
  value,
  onChange,
  min = 0,
  max,
  step = 1,
  help,
}: {
  label: string;
  value: NumberValue;
  onChange: (value: NumberValue) => void;
  min?: number;
  max?: number;
  step?: number;
  help?: string;
}) {
  return (
    <SettingsField label={label} help={help}>
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) =>
          onChange(event.target.value === "" ? "" : event.target.valueAsNumber)
        }
        className={compactField + " block w-full min-w-0"}
        style={{ width: "100%", minWidth: 0 }}
      />
    </SettingsField>
  );
}
