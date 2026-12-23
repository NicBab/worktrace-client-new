import { SectionCard } from "@/components/ui/WorkspaceTable";

const fields = [
  {
    name: "summary",
    label: "Summary",
    placeholder: "Brief summary of the work...",
    rows: 2,
    wide: true,
  },
  {
    name: "scope",
    label: "Scope of work",
    placeholder: "Detailed scope of work...",
    rows: 4,
    wide: true,
  },
  {
    name: "assumptions",
    label: "Assumptions",
    placeholder: "Assumptions...",
    rows: 3,
    wide: false,
  },
  {
    name: "exclusions",
    label: "Exclusions",
    placeholder: "Exclusions...",
    rows: 3,
    wide: false,
  },
  {
    name: "customerResponsibilities",
    label: "Customer responsibilities",
    placeholder: "Access, utilities, clearances...",
    rows: 2,
    wide: false,
  },
  {
    name: "warrantyTerms",
    label: "Warranty terms",
    placeholder: "Warranty and guarantee terms...",
    rows: 2,
    wide: false,
  },
  {
    name: "internalNotes",
    label: "Internal notes",
    placeholder: "Not shown to the customer",
    rows: 2,
    wide: true,
  },
] as const;

export function EstimateScopeTerms({ disabled }: { disabled: boolean }) {
  return (
    <SectionCard title="Scope & terms">
      <fieldset
        disabled={disabled}
        className="grid min-w-0 gap-4 p-4 md:grid-cols-2"
      >
        {fields.map((field) => (
          <label
            key={field.name}
            className={`block min-w-0 space-y-1.5 text-xs font-medium ${field.wide ? "md:col-span-2" : ""}`}
          >
            <span>{field.label}</span>
            <textarea
              name={field.name}
              placeholder={field.placeholder}
              rows={field.rows}
              className="wt-focus-ring block w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            />
          </label>
        ))}
      </fieldset>
    </SectionCard>
  );
}
