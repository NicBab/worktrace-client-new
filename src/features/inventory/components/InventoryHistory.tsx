import { ArrowLeft } from "lucide-react";
import { DataTable, type TableColumn } from "@/components/ui/WorkspaceTable";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { formatDateLabel } from "@/lib/date";
import type { InventoryTransaction } from "../inventory.types";

const columns: TableColumn<InventoryTransaction>[] = [
  {
    key: "number",
    header: "Tx #",
    render: (row) => (
      <span className="font-mono text-xs">{row.transactionNumber}</span>
    ),
  },
  {
    key: "type",
    header: "Type",
    render: (row) => (
      <span className="rounded-md border border-border px-2 py-0.5 text-xs capitalize">
        {row.transactionType.replaceAll("_", " ")}
      </span>
    ),
  },
  {
    key: "quantity",
    header: "Qty",
    render: (row) => (
      <span className="font-medium tabular-nums">{row.quantity}</span>
    ),
  },
  {
    key: "warehouse",
    header: "Warehouse",
    render: (row) =>
      row.fromWarehouseName && row.toWarehouseName
        ? `${row.fromWarehouseName} → ${row.toWarehouseName}`
        : row.warehouseName ||
          row.fromWarehouseName ||
          row.toWarehouseName ||
          "—",
  },
  { key: "member", header: "By", render: (row) => row.memberName || "—" },
  { key: "reference", header: "Reference", render: (row) => row.reference || "—" },
  {
    key: "date",
    header: "Date",
    render: (row) => (
      <span className="whitespace-nowrap text-xs text-muted-foreground">
        {formatDateLabel(row.transactionDate, {
          month: "short",
          day: "numeric",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        })}
      </span>
    ),
  },
];

export function InventoryHistory({
  transactions,
}: {
  transactions: readonly InventoryTransaction[];
}) {
  return (
    <section className="wt-surface overflow-hidden">
      <header className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">Transaction History</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Immutable record — quantities are derived from these transactions.
        </p>
      </header>
      {transactions.length > 0 ? (
        <DataTable columns={columns} data={[...transactions]} empty={null} />
      ) : (
        <RecordEmpty
          icon={<ArrowLeft className="size-5" />}
          message="No transactions yet"
          detail="Receive, issue, transfer, or adjust to create transaction records."
        />
      )}
    </section>
  );
}
