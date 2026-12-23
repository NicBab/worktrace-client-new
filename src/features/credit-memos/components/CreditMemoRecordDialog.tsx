import { FormDialog } from "@/components/ui/FormDialog";
import type { CreditMemoDetailRecord } from "../credit-memos.types";
import {
  creditMemoReasonLabels,
  creditMemoSyncLabels,
  formatCreditMemoDetailDate,
} from "../credit-memos.utils";

export function CreditMemoRecordDialog({
  record,
  onClose,
}: {
  record: CreditMemoDetailRecord;
  onClose: () => void;
}) {
  const fields: [string, string | number | undefined][] = [
    ["Credit Memo Number", record.number],
    ["Customer ID", record.customerId],
    ["Customer Name", record.customerName],
    ["Original Invoice ID", record.originalInvoiceId],
    ["Original Invoice Number", record.originalInvoiceNumber],
    ["Status", record.status],
    ["Credit Date", formatCreditMemoDetailDate(record.creditDate)],
    ["Reason", creditMemoReasonLabels[record.reason]],
    ["Reason Detail", record.reasonDetail],
    ["Currency", record.currency],
    ["Subtotal", record.subtotal],
    ["Tax Amount", record.taxAmount],
    ["Total", record.total],
    ["Applied Amount", record.appliedAmount],
    ["Remaining Amount", record.remainingAmount],
    ["Approved By Name", record.approvedByName],
    ["Issued At", formatCreditMemoDetailDate(record.issuedAt)],
    [
      "Accounting Sync Status",
      record.accountingSyncStatus
        ? creditMemoSyncLabels[record.accountingSyncStatus]
        : undefined,
    ],
    ["Notes", record.notes],
    ["Created Date", formatCreditMemoDetailDate(record.createdDate, true)],
    [
      "Is Sample",
      record.isSample === undefined
        ? undefined
        : record.isSample
          ? "Yes"
          : "No",
    ],
  ];
  return (
    <FormDialog
      title={record.customerName}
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
