import { Panel } from "@/components/ui/ReportEditorUI";
import { formatDateLabel } from "@/lib/date";
import type { PayrollDateRange } from "@/features/payroll/payroll.types";

const columns = [
  "Date",
  "Classification",
  "Regular",
  "OT",
  "DT",
  "Total",
] as const;

export function LaborHistory({ range }: { range: PayrollDateRange }) {
  const valid = !!range.from && !!range.to && range.from <= range.to;
  const subtitle = valid
    ? `${formatDateLabel(range.from)} – ${formatDateLabel(range.to)}`
    : "Select a valid date range.";

  return (
    <Panel title="Labor history" subtitle={subtitle}>
      <div className="min-w-0 overflow-x-auto">
        <table aria-label="Labor history" className="w-full text-sm">
          <thead className="border-b border-border text-left text-xs text-muted-foreground">
            <tr>
              {columns.map((column, index) => (
                <th
                  key={column}
                  scope="col"
                  className={`whitespace-nowrap px-3 py-2 font-medium ${index >= 2 ? "text-right" : ""}`}
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td
                colSpan={6}
                className="px-4 py-10 text-center text-sm text-muted-foreground"
              >
                {valid
                  ? "No labor entries in this period."
                  : "Choose a start and end date."}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
