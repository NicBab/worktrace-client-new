"use client";
import { Panel } from "@/components/ui/ReportEditorUI";
import { SelectField } from "@/components/ui/SelectField";
const zones = [
  ["America/New_York", "Eastern — New York"],
  ["America/Chicago", "Central — Chicago"],
  ["America/Denver", "Mountain — Denver"],
  ["America/Phoenix", "Mountain — Phoenix"],
  ["America/Los_Angeles", "Pacific — Los Angeles"],
  ["America/Anchorage", "Alaska — Anchorage"],
  ["Pacific/Honolulu", "Hawaii — Honolulu"],
  ["UTC", "UTC"],
] as const;
export function EmployeeTimeZone({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <Panel
      title="Time zone"
      subtitle="The zone your work days and timesheets are read in."
    >
      <div className="p-4 pt-5">
        <label className="block max-w-sm space-y-1.5 text-xs">
          <span>Time zone</span>
          <SelectField
            value={value}
            onChange={(event) => onChange(event.target.value)}
          >
            {!zones.some(([id]) => id === value) && (
              <option value={value}>{value}</option>
            )}
            {zones.map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </SelectField>
        </label>
      </div>
    </Panel>
  );
}
