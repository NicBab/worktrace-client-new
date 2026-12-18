import { Panel } from "@/components/ui/ReportEditorUI";
const kinds = [
  "Daily Labor Reports",
  "Safety Reports",
  "Estimates",
  "Invoices",
  "Work Orders",
  "Projects",
];
export function CustomerNumbering() {
  return (
    <Panel
      title="Document numbering"
      subtitle="Document numbers are assigned by your service provider."
    >
      <div className="space-y-3 p-4">
        <p className="text-xs text-muted-foreground">
          Existing records keep their numbers. Customer accounts cannot change
          the provider’s document numbering conventions.
        </p>
        <div className="overflow-hidden rounded-lg border border-border">
          {kinds.map((label) => (
            <div
              className="flex items-center justify-between gap-3 border-b border-border p-3 last:border-b-0"
              key={label}
            >
              <div>
                <p className="text-sm font-medium">{label}</p>
                <p className="text-xs text-muted-foreground">
                  Managed by your service provider
                </p>
              </div>
              <span className="rounded bg-muted px-2 py-1 text-xs uppercase text-muted-foreground">
                Company
              </span>
            </div>
          ))}
        </div>
      </div>
    </Panel>
  );
}
