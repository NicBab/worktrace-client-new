import { FormDialog } from "@/components/ui/FormDialog";
import type { ToolCheckoutRecord } from "../tool-checkout.types";
import { formatCheckoutDetailDate } from "../tool-checkout.utils";

export function ToolCheckoutRecordDialog({
  record,
  onClose,
}: {
  record: ToolCheckoutRecord;
  onClose: () => void;
}) {
  const fields: [string, string | undefined][] = [
    ["Asset ID", record.assetId],
    ["Asset Number", record.assetNumber],
    ["Asset Name", record.assetName],
    ["Checked Out By Membership ID", record.checkedOutByMembershipId],
    ["Checked Out By Name", record.checkedOutByName],
    ["Checked Out At", formatCheckoutDetailDate(record.checkedOutAt)],
    ["Actual Return At", formatCheckoutDetailDate(record.actualReturnAt)],
    ["Return Condition", record.returnCondition],
    ["Returned To Membership ID", record.returnedToMembershipId],
    ["Returned To Name", record.returnedToName],
    ["Status", record.status],
    ["Created Date", formatCheckoutDetailDate(record.createdDate)],
    [
      "Is Sample",
      record.isSample === undefined ? undefined : record.isSample ? "Yes" : "No",
    ],
  ];

  if (record.expectedReturnAt) {
    fields.push([
      "Expected Return At",
      formatCheckoutDetailDate(record.expectedReturnAt),
    ]);
  }
  if (record.notes) fields.push(["Notes", record.notes]);

  return (
    <FormDialog
      title={record.assetNumber}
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
