import { useState } from "react";
import { CreditCard, Search } from "lucide-react";
import {
  ExportableTable,
  type ExportableColumn,
} from "@/components/ui/ExportableTable";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { compactField } from "@/components/ui/WorkspaceTable";
import { formatCurrency } from "@/lib/format-currency";
import { formatDateLabel } from "@/lib/date";
import type { PaymentRecord } from "../payments.types";
import {
  filterPayments,
  paymentMethodLabels,
  paymentStatusLabels,
} from "../payments.utils";
import { PaymentStatusBadge } from "./PaymentStatusBadge";

const columns: ExportableColumn<PaymentRecord>[] = [
  {
    key: "number",
    header: "Number",
    render: (row) => (
      <span className="whitespace-nowrap font-medium text-primary">
        {row.number}
      </span>
    ),
    exportValue: (row) => row.number,
  },
  {
    key: "customer",
    header: "Customer",
    render: (row) => row.customerName,
    exportValue: (row) => row.customerName,
  },
  {
    key: "date",
    header: "Date",
    className: "whitespace-nowrap",
    render: (row) => formatDateLabel(row.paymentDate ?? ""),
    exportValue: (row) => row.paymentDate ?? "",
  },
  {
    key: "amount",
    header: "Amount",
    className: "text-right whitespace-nowrap",
    render: (row) => formatCurrency(row.amount),
    exportValue: (row) => row.amount,
  },
  {
    key: "allocated",
    header: "Allocated",
    className: "text-right whitespace-nowrap",
    render: (row) => formatCurrency(row.allocatedAmount),
    exportValue: (row) => row.allocatedAmount,
  },
  {
    key: "unallocated",
    header: "Unallocated",
    className: "text-right whitespace-nowrap",
    render: (row) => formatCurrency(row.unallocatedAmount),
    exportValue: (row) => row.unallocatedAmount,
  },
  {
    key: "method",
    header: "Method",
    render: (row) => paymentMethodLabels[row.method],
    exportValue: (row) => paymentMethodLabels[row.method],
  },
  {
    key: "status",
    header: "Status",
    className: "whitespace-nowrap",
    render: (row) => <PaymentStatusBadge status={row.status} />,
    exportValue: (row) => paymentStatusLabels[row.status],
  },
];

export function PaymentsTable({
  records,
  onOpen,
}: {
  records?: readonly PaymentRecord[];
  onOpen?: (record: PaymentRecord) => void;
}) {
  const [search, setSearch] = useState("");
  return (
    <ExportableTable
      title="All Payments"
      rows={filterPayments(records ?? [], search)}
      columns={columns}
      filename="payments.csv"
      onOpen={onOpen}
      empty={
        <RecordEmpty
          icon={<CreditCard className="size-5" />}
          message={
            records ? "No payments found" : "Payment data is not connected yet"
          }
          detail={records && search ? "Try a different search." : undefined}
        />
      }
      controls={
        <label className="relative w-full sm:w-60">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            aria-label="Search payments"
            placeholder="Search payments..."
            className={`${compactField} w-full pl-9`}
            value={search}
            disabled={!records}
            onChange={(event) => setSearch(event.target.value)}
          />
        </label>
      }
    />
  );
}
