"use client";

import { Download } from "lucide-react";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { formatDateLabel } from "@/lib/date";
import type { ExpenseRecord } from "../expenses.types";
import { downloadPreviewReceipt } from "../expenses.utils";

const numericDate: Intl.DateTimeFormatOptions = {
  month: "numeric",
  day: "numeric",
  year: "numeric",
};

export function ExpenseDetailDialog({
  record,
  onClose,
}: {
  record: ExpenseRecord;
  onClose: () => void;
}) {
  const fields = [
    ["Expense Number", record.number],
    ["Member Name", record.memberName],
    ["Customer Name", record.customerName],
    ["Project Name", record.projectName],
    ["Job #", record.jobNumber],
    ["Job Title", record.jobTitle],
    ["Vendor Name", record.vendorName],
    ["Category", record.category],
    ["Expense Date", formatDateLabel(record.expenseDate, numericDate)],
    ["Description", record.description],
    ["Amount", record.amount],
    ["Tax Amount", record.taxAmount],
    ["Currency", record.currency],
    ["Payment Method", record.paymentMethod],
    ["Billable Status", record.billableStatus],
    ["Customer Price", record.customerPrice],
    ["Markup Percent", record.markupPercent],
    ["Cost Code Name", record.costCodeName],
    ["Approval Status", record.status],
    ["Approved By Name", record.approvedByName],
    [
      "Approved At",
      record.approvedAt && formatDateLabel(record.approvedAt, numericDate),
    ],
    ["Rejected By Name", record.rejectedByName],
    [
      "Rejected At",
      record.rejectedAt && formatDateLabel(record.rejectedAt, numericDate),
    ],
    ["Rejection Reason", record.rejectionReason],
    ["Billing Status", record.billingStatus],
    ["Notes", record.notes],
    [
      "Created Date",
      record.createdDate &&
        formatDateLabel(record.createdDate, {
          ...numericDate,
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
        }),
    ],
  ].filter(([, value]) => value !== undefined && value !== "");
  const receipt = record.receipt;
  return (
    <FormDialog
      title={record.customerName}
      description="Full record details"
      onClose={onClose}
      className="max-w-2xl"
    >
      <dl className="mt-5 grid gap-x-6 gap-y-4 sm:grid-cols-2">
        {fields.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-xs uppercase tracking-wide text-muted-foreground">
              {label}
            </dt>
            <dd className="mt-1 break-words text-sm">{value}</dd>
          </div>
        ))}
      </dl>
      {receipt && (
        <button
          type="button"
          onClick={() => downloadPreviewReceipt(receipt)}
          className={`${recordOutline} mt-5 max-w-full`}
        >
          <Download className="size-4 shrink-0" aria-hidden="true" />
          <span className="truncate">{receipt.name}</span>
        </button>
      )}
    </FormDialog>
  );
}
