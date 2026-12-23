import { RecordFields } from "@/components/ui/RecordPanel";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import { formatDateLabel } from "@/lib/date";
import type { InvoiceDetailRecord, InvoiceApproval } from "../invoices.types";
import { invoiceBillingLabels, invoiceDeliveryLabels } from "../invoices.utils";

export function InvoiceDetailInformation({
  record,
}: {
  record: InvoiceDetailRecord;
}) {
  return (
    <SectionCard title="Invoice Details">
      <RecordFields
        fields={[
          { label: "Customer", value: record.customerName },
          { label: "Project", value: record.projectName },
          {
            label: "Billing Method",
            value: record.billingMethod
              ? invoiceBillingLabels[record.billingMethod]
              : undefined,
          },
          { label: "Customer PO", value: record.customerPoNumber || "—" },
          {
            label: "Invoice Date",
            value: formatDateLabel(record.invoiceDate ?? ""),
          },
          { label: "Due Date", value: formatDateLabel(record.dueDate ?? "") },
          ...(record.deliveryStatus && record.deliveryStatus !== "not_sent"
            ? [
                {
                  label: "Delivery",
                  value: invoiceDeliveryLabels[record.deliveryStatus],
                },
              ]
            : []),
          ...(record.deliverySentAt
            ? [
                {
                  label: "Sent At",
                  value: formatDateLabel(record.deliverySentAt),
                },
              ]
            : []),
          ...(record.customerMessage
            ? [
                {
                  label: "Customer Message",
                  value: record.customerMessage,
                  wide: true,
                },
              ]
            : []),
          ...(record.internalNotes
            ? [
                {
                  label: "Internal Notes",
                  value: record.internalNotes,
                  wide: true,
                },
              ]
            : []),
        ]}
      />
    </SectionCard>
  );
}

export function InvoiceApprovalHistory({
  approvals,
}: {
  approvals?: readonly InvoiceApproval[];
}) {
  return (
    <SectionCard title="Approval History">
      {approvals?.length ? (
        <ul className="divide-y divide-border">
          {approvals.map((approval) => (
            <li key={approval.id} className="space-y-1 p-4 text-sm">
              <p className="font-medium">
                {approval.reviewerName ?? "—"} — {approval.action}
              </p>
              {approval.comments && <p>{approval.comments}</p>}
              <p className="text-xs text-muted-foreground">
                {formatDateLabel(approval.date ?? "")}
              </p>
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid min-h-36 place-items-center px-4 py-12 text-center text-sm font-medium">
          {approvals ? "No approvals yet" : "Approval history is not available"}
        </div>
      )}
    </SectionCard>
  );
}

export function InvoiceVoidInformation({
  record,
}: {
  record: InvoiceDetailRecord;
}) {
  return (
    <SectionCard title="Void Information">
      <RecordFields
        fields={[
          { label: "Voided By", value: record.voidedByName },
          { label: "Voided At", value: formatDateLabel(record.voidedAt ?? "") },
          { label: "Reason", value: record.voidReason, wide: true },
        ]}
      />
    </SectionCard>
  );
}
