"use client";
import { useRouter } from "next/navigation";
import { Download } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { downloadCsv } from "@/lib/download-csv";
import { formatCurrency } from "@/lib/format-currency";
import { formatDateLabel } from "@/lib/date";
import type {
  PaymentDetailRecord,
  PaymentInvoiceOption,
} from "../payments.types";
import { paymentMethodLabels, paymentStatusLabels } from "../payments.utils";
import { PaymentStatusBadge } from "./PaymentStatusBadge";
import { PaymentSummary } from "./PaymentSummary";
import { PaymentAllocationPanel } from "./PaymentAllocationPanel";
import { PaymentAllocationHistory } from "./PaymentAllocationHistory";

export function PaymentDetail({
  record,
  invoiceOptions = [],
  preview = false,
}: {
  record?: PaymentDetailRecord;
  invoiceOptions?: readonly PaymentInvoiceOption[];
  preview?: boolean;
}) {
  const router = useRouter();
  const back = () => router.push("/financial/payments");
  if (!record)
    return (
      <section className="space-y-5">
        <PageHeader
          title="Payment"
          description="Payment record"
          breadcrumbs={["Payments"]}
          onBack={back}
        />
        <div className="wt-surface">
          <RecordEmpty
            message={
              preview
                ? "Payment not found"
                : "Payment data is not connected yet"
            }
          />
        </div>
      </section>
    );
  const exportRecord = () =>
    downloadCsv(`${record.number}.csv`, [
      ["Field", "Value"],
      ["Number", record.number],
      ["Customer", record.customerName],
      ["Date", record.paymentDate ?? ""],
      ["Amount", record.amount],
      ["Allocated", record.allocatedAmount],
      ["Unallocated", record.unallocatedAmount],
      ["Method", paymentMethodLabels[record.method]],
      ["Status", paymentStatusLabels[record.status]],
      ["Reference", record.referenceNumber ?? ""],
    ]);
  return (
    <section className="space-y-5">
      <PageHeader
        title={record.number}
        description={record.customerName}
        breadcrumbs={["Payments", record.number]}
        onBack={back}
        actions={
          <button
            type="button"
            className={recordOutline}
            onClick={exportRecord}
          >
            <Download className="size-4" /> Export
          </button>
        }
      />
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <PaymentStatusBadge status={record.status} />
        <span>Date: {formatDateLabel(record.paymentDate ?? "")}</span>
        <span aria-hidden="true">·</span>
        <span>Amount: {formatCurrency(record.amount)}</span>
        <span aria-hidden="true">·</span>
        <span>Method: {paymentMethodLabels[record.method]}</span>
        {record.referenceNumber && (
          <>
            <span aria-hidden="true">·</span>
            <span>Ref: {record.referenceNumber}</span>
          </>
        )}
      </div>
      <div className="grid items-start gap-4 lg:grid-cols-3">
        <PaymentSummary record={record} />
        <div className="min-w-0 lg:col-span-2">
          <PaymentAllocationPanel
            key={record.id}
            record={record}
            invoiceOptions={invoiceOptions}
            preview={preview}
          />
        </div>
      </div>
      <PaymentAllocationHistory record={record} />
    </section>
  );
}
