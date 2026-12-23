import Link from "next/link";
import { CreditCard } from "lucide-react";
import {
  ExportableTable,
  type ExportableColumn,
} from "@/components/ui/ExportableTable";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { formatCurrency } from "@/lib/format-currency";
import { formatDateLabel } from "@/lib/date";
import type { PaymentDetailRecord, PaymentAllocation } from "../payments.types";
const columns: ExportableColumn<PaymentAllocation>[] = [
  {
    key: "invoice",
    header: "Invoice",
    render: (row) =>
      row.invoiceId ? (
        <Link
          className="font-medium text-primary hover:underline wt-focus-ring"
          href={`/financial/invoices/${encodeURIComponent(row.invoiceId)}`}
        >
          {row.invoiceNumber}
        </Link>
      ) : (
        row.invoiceNumber
      ),
    exportValue: (row) => row.invoiceNumber,
  },
  {
    key: "amount",
    header: "Amount",
    className: "text-right whitespace-nowrap",
    render: (row) => formatCurrency(row.amount),
    exportValue: (row) => row.amount,
  },
  {
    key: "applied",
    header: "Applied",
    className: "whitespace-nowrap",
    render: (row) => formatDateLabel(row.appliedAt ?? ""),
    exportValue: (row) => row.appliedAt ?? "",
  },
  {
    key: "by",
    header: "By",
    render: (row) => row.appliedByName ?? "—",
    exportValue: (row) => row.appliedByName ?? "",
  },
];

export function PaymentAllocationHistory({
  record,
}: {
  record: PaymentDetailRecord;
}) {
  return (
    <ExportableTable
      title="Allocation History"
      rows={record.allocations ?? []}
      columns={columns}
      filename={`${record.number}-allocations.csv`}
      empty={
        <RecordEmpty
          icon={<CreditCard className="size-5" />}
          message={
            record.allocations
              ? "No allocations yet"
              : "Allocation history is not available"
          }
          detail={
            record.allocations
              ? "Allocate this payment to one or more invoices."
              : undefined
          }
        />
      }
    />
  );
}
