import { useState } from "react";
import { Search } from "lucide-react";
import {
  ExportableTable,
  type ExportableColumn,
} from "@/components/ui/ExportableTable";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { compactField } from "@/components/ui/WorkspaceTable";
import { formatCurrency } from "@/lib/format-currency";
import { formatDateLabel } from "@/lib/date";
import type { InvoiceRecord } from "../invoices.types";
import {
  filterInvoices,
  invoiceStatusLabels,
  invoiceSyncLabels,
} from "../invoices.utils";
import { InvoiceStatusBadge, InvoiceSyncBadge } from "./InvoiceBadges";

const columns: ExportableColumn<InvoiceRecord>[] = [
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
    render: (row) => formatDateLabel(row.invoiceDate ?? ""),
    exportValue: (row) => row.invoiceDate ?? "",
  },
  {
    key: "due",
    header: "Due",
    className: "whitespace-nowrap",
    render: (row) => formatDateLabel(row.dueDate ?? ""),
    exportValue: (row) => row.dueDate ?? "",
  },
  {
    key: "total",
    header: "Total",
    className: "text-right whitespace-nowrap",
    render: (row) => formatCurrency(row.total),
    exportValue: (row) => row.total,
  },
  {
    key: "balance",
    header: "Balance",
    className: "text-right whitespace-nowrap",
    render: (row) => formatCurrency(row.balanceDue),
    exportValue: (row) => row.balanceDue,
  },
  {
    key: "status",
    header: "Status",
    className: "whitespace-nowrap",
    render: (row) => <InvoiceStatusBadge status={row.status} />,
    exportValue: (row) => invoiceStatusLabels[row.status],
  },
  {
    key: "sync",
    header: "Sync",
    render: (row) => <InvoiceSyncBadge status={row.accountingSyncStatus} />,
    exportValue: (row) =>
      row.accountingSyncStatus
        ? invoiceSyncLabels[row.accountingSyncStatus]
        : "",
  },
];

export function InvoicesListTable({
  records,
  onOpen,
}: {
  records?: readonly InvoiceRecord[];
  onOpen?: (record: InvoiceRecord) => void;
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  return (
    <ExportableTable
      title="All Invoices"
      rows={filterInvoices(records ?? [], search, status)}
      columns={columns}
      filename="invoices.csv"
      onOpen={onOpen}
      empty={
        <RecordEmpty
          message={
            records ? "No invoices found" : "Invoice data is not connected yet"
          }
          detail={
            records && (search || status)
              ? "Try a different search or status."
              : undefined
          }
        />
      }
      controls={
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <label className="relative min-w-40 flex-1 sm:w-56">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              aria-label="Search invoices"
              placeholder="Search invoices..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              disabled={!records}
              className={`${compactField} w-full pl-9`}
            />
          </label>
          <div className="w-full sm:w-40">
            <SelectField
              aria-label="Filter by status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              disabled={!records}
            >
              <option value="">All Statuses</option>
              {Object.entries(invoiceStatusLabels).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </SelectField>
          </div>
        </div>
      }
    />
  );
}
