import { SelectField } from "@/components/ui/SelectField";
import { SettingsField } from "@/components/ui/SettingsField";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import type { RegionalSettings } from "../company-settings.types";

const fields = [
  {
    key: "timeZone",
    label: "Time zone",
    options: [
      "America/Chicago",
      "America/New_York",
      "America/Denver",
      "America/Phoenix",
      "America/Los_Angeles",
      "UTC",
    ].map((value) => ({ value, label: value })),
  },
  {
    key: "currency",
    label: "Currency",
    options: ["USD", "CAD", "EUR", "GBP", "AUD"].map((value) => ({
      value,
      label: value,
    })),
  },
  {
    key: "dateFormat",
    label: "Date format",
    options: ["MMM d, yyyy", "MM/DD/YYYY", "DD/MM/YYYY", "yyyy-MM-dd"].map(
      (value) => ({ value, label: value }),
    ),
  },
  {
    key: "timeFormat",
    label: "Time format",
    options: [
      { value: "12h", label: "12-hour" },
      { value: "24h", label: "24-hour" },
    ],
  },
  {
    key: "measurement",
    label: "Measurement system",
    options: [
      { value: "imperial", label: "Imperial (ft, lb)" },
      { value: "metric", label: "Metric (m, kg)" },
    ],
  },
] as const;

export function RegionalSettingsPanel({
  value,
  onChange,
}: {
  value: RegionalSettings;
  onChange: (value: RegionalSettings) => void;
}) {
  return (
    <SectionCard title="Regional preferences">
      <div className="grid gap-5 p-4 md:grid-cols-2">
        {fields.map(({ key, label, options }) => (
          <SettingsField key={key} label={label}>
            <SelectField
              value={value[key]}
              onChange={(event) =>
                onChange({ ...value, [key]: event.target.value })
              }
            >
              {options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </SelectField>
          </SettingsField>
        ))}
      </div>
    </SectionCard>
  );
}
