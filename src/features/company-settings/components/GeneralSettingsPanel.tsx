import { SelectField } from "@/components/ui/SelectField";
import { SettingsField } from "@/components/ui/SettingsField";
import { compactField, SectionCard } from "@/components/ui/WorkspaceTable";
import type { CompanyGeneralSettings } from "../company-settings.types";

const industries = [
  "Mechanical Contractor",
  "Electrical Contractor",
  "HVAC",
  "Plumbing",
  "Construction",
  "Utilities",
  "Municipality",
  "Automation Integrator",
  "Field Service",
  "Industrial",
  "Other",
];

const fields = [
  { key: "companyName", label: "Company name", type: "text" },
  { key: "industry", label: "Industry", type: "select" },
  { key: "phone", label: "Phone", type: "tel" },
  { key: "email", label: "Email", type: "email" },
  { key: "website", label: "Website", type: "url" },
  { key: "address", label: "Address", type: "text" },
] as const;

export function GeneralSettingsPanel({
  value,
  onChange,
}: {
  value: CompanyGeneralSettings;
  onChange: (value: CompanyGeneralSettings) => void;
}) {
  return (
    <SectionCard title="General information">
      <div className="grid gap-5 p-4 md:grid-cols-2">
        {fields.map(({ key, label, type }) => (
          <SettingsField key={key} label={label}>
            {type === "select" ? (
              <SelectField
                value={value.industry}
                onChange={(event) =>
                  onChange({ ...value, industry: event.target.value })
                }
              >
                {industries.map((industry) => (
                  <option key={industry}>{industry}</option>
                ))}
              </SelectField>
            ) : (
              <input
                className={compactField + " block w-full min-w-0"}
                style={{ width: "100%", minWidth: 0 }}
                type={type}
                value={value[key]}
                onChange={(event) =>
                  onChange({ ...value, [key]: event.target.value })
                }
                required={key === "companyName"}
              />
            )}
          </SettingsField>
        ))}
      </div>
    </SectionCard>
  );
}
