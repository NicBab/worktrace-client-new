import { FormDialog } from "@/components/ui/FormDialog";
import { formatDateLabel } from "@/lib/date";
import type { MaintenanceSelection } from "../maintenance.types";

const dateOptions = {
  month: "numeric",
  day: "numeric",
  year: "numeric",
} as const;

export function MaintenanceRecordDialog({
  selection,
  onClose,
}: {
  selection: MaintenanceSelection;
  onClose: () => void;
}) {
  const entry = selection.entry;
  const identity: [string, string | number | undefined][] = [
    ["Asset ID", entry.assetId],
    ["Asset Number", entry.assetNumber],
    ["Asset Name", entry.assetName],
    ["Task Name", entry.taskName],
    ["Task Type", entry.taskType],
  ];
  const fields: [string, string | number | undefined][] =
    selection.kind === "schedule"
      ? [
          ...identity,
          ["Interval Type", selection.entry.intervalType],
          ["Interval Value", selection.entry.intervalValue],
          [
            "Last Performed Date",
            formatDateLabel(selection.entry.lastPerformedDate ?? "", dateOptions),
          ],
          ["Last Performed Value", selection.entry.lastPerformedValue],
          [
            "Next Due Date",
            formatDateLabel(selection.entry.nextDueDate ?? "", dateOptions),
          ],
          ["Next Due Value", selection.entry.nextDueValue],
          ["Assigned Technician Name", selection.entry.assignedTechnicianName],
          ["Status", selection.entry.status],
        ]
      : [
          ...identity,
          [
            "Completed Date",
            formatDateLabel(selection.entry.completedDate ?? "", dateOptions),
          ],
          ["Completed By Name", selection.entry.completedByName],
          ["Technician Name", selection.entry.technicianName],
          ["Meter Reading", selection.entry.meterReading],
          ["Notes", selection.entry.notes],
          ["Cost", selection.entry.cost],
        ];

  fields.push(
    [
      "Created Date",
      formatDateLabel(entry.createdDate ?? "", {
        ...dateOptions,
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      }),
    ],
    [
      "Is Sample",
      entry.isSample === undefined ? undefined : entry.isSample ? "Yes" : "No",
    ],
  );

  return (
    <FormDialog
      title={entry.assetNumber}
      description="Full record details"
      onClose={onClose}
      className="max-w-2xl"
    >
      <dl className="mt-5 grid gap-x-6 gap-y-3 sm:grid-cols-2">
        {fields.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">
              {label}
            </dt>
            <dd className="mt-0.5 break-words text-sm">{value ?? "—"}</dd>
          </div>
        ))}
      </dl>
    </FormDialog>
  );
}
