import { useState } from "react";
import { Receipt, Search } from "lucide-react";
import {
  ExportableTable,
  type ExportableColumn,
} from "@/components/ui/ExportableTable";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { compactField } from "@/components/ui/WorkspaceTable";
import { formatCurrency } from "@/lib/format-currency";
import { formatDateLabel } from "@/lib/date";
import type { CreditMemoDetailRecord } from "../credit-memos.types";
import {
  creditMemoReasonLabels,
  creditMemoStatusLabels,
  filterCreditMemos,
} from "../credit-memos.utils";
import { CreditMemoStatusBadge } from "./CreditMemoStatusBadge";
const columns: ExportableColumn<CreditMemoDetailRecord>[] = [
  {
    key: "number",
    header: "Number",
    className: "whitespace-nowrap",
    render: (row) => row.number,
    exportValue: (row) => row.number,
  },
  {
    key: "customer",
    header: "Customer",
    render: (row) => row.customerName,
    exportValue: (row) => row.customerName,
  },
  {
    key: "originalInvoice",
    header: "Original Invoice",
    className: "whitespace-nowrap",
    render: (row) => row.originalInvoiceNumber ?? "",
    exportValue: (row) => row.originalInvoiceNumber ?? "",
  },
  {
    key: "date",
    header: "Date",
    className: "whitespace-nowrap",
    render: (row) => formatDateLabel(row.displayDate ?? row.creditDate ?? ""),
    exportValue: (row) => row.creditDate ?? row.displayDate ?? "",
  },
  {
    key: "reason",
    header: "Reason",
    render: (row) => (
      <span className="text-xs">{creditMemoReasonLabels[row.reason]}</span>
    ),
    exportValue: (row) => creditMemoReasonLabels[row.reason],
  },
  {
    key: "amount",
    header: "Amount",
    className: "text-right whitespace-nowrap",
    render: (row) => formatCurrency(Math.round(row.total)),
    exportValue: (row) => row.total,
  },
  {
    key: "remaining",
    header: "Remaining",
    className: "text-right whitespace-nowrap",
    render: (row) => formatCurrency(Math.round(row.remainingAmount)),
    exportValue: (row) => row.remainingAmount,
  },
  {
    key: "status",
    header: "Status",
    className: "whitespace-nowrap",
    render: (row) => <CreditMemoStatusBadge status={row.status} />,
    exportValue: (row) => creditMemoStatusLabels[row.status],
  },
];

export function CreditMemosTable({
  records,
  onOpen,
}: {
  records?: readonly CreditMemoDetailRecord[];
  onOpen?: (record: CreditMemoDetailRecord) => void;
}) {
  const [search, setSearch] = useState("");
  const matches = filterCreditMemos(records ?? [], search);
  return (
    <ExportableTable
      title="All Credit Memos"
      rows={matches}
      columns={columns}
      filename="credit-memos.csv"
      onOpen={onOpen}
      empty={
        <RecordEmpty
          icon={<Receipt className="size-5" />}
          message={
            records
              ? "No credit memos found"
              : "Credit memo data is not connected yet"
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
            aria-label="Search credit memos"
            placeholder="Search credit memos..."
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
