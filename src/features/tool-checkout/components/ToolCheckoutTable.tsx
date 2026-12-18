import { useState } from "react";
import { Download, Hammer, Search, SlidersHorizontal } from "lucide-react";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import {
  compactField,
  DataTable,
  type TableColumn,
} from "@/components/ui/WorkspaceTable";
import { formatDateLabel } from "@/lib/date";
import { downloadCsv } from "@/lib/download-csv";
import type { ToolCheckoutRecord } from "../tool-checkout.types";
import {
  isToolCheckoutOverdue,
  toolCheckoutStatusLabels,
} from "../tool-checkout.utils";
import { ToolCheckoutStatusBadge } from "./ToolCheckoutStatusBadge";

type CheckoutColumn = TableColumn<ToolCheckoutRecord> & {
  exportValue?: (row: ToolCheckoutRecord) => string;
};

function checkoutColumns(
  asOf?: string,
  onReturn?: (record: ToolCheckoutRecord) => void,
): CheckoutColumn[] {
  return [
    {
      key: "assetName",
      header: "Tool",
      render: (row) => (
        <div className="min-w-40">
          <p className="font-medium">{row.assetName}</p>
          <p className="font-mono text-xs text-muted-foreground">
            {row.assetNumber}
          </p>
        </div>
      ),
      exportValue: (row) => `${row.assetName} (${row.assetNumber})`,
    },
    {
      key: "checkedOutByName",
      header: "Checked Out By",
      render: (row) => row.checkedOutByName || "—",
      exportValue: (row) => row.checkedOutByName ?? "",
    },
    {
      key: "checkedOutAt",
      header: "Out Since",
      className: "whitespace-nowrap",
      render: (row) => formatDateLabel(row.checkedOutAt),
      exportValue: (row) => row.checkedOutAt,
    },
    {
      key: "expectedReturnAt",
      header: "Expected Return",
      className: "whitespace-nowrap",
      render: (row) => (
        <div
          className={
            isToolCheckoutOverdue(row, asOf) ? "text-destructive" : undefined
          }
        >
          {formatDateLabel(row.expectedReturnAt ?? "")}
          {isToolCheckoutOverdue(row, asOf) && (
            <p className="text-xs font-medium">Overdue</p>
          )}
        </div>
      ),
      exportValue: (row) => row.expectedReturnAt ?? "",
    },
    {
      key: "actualReturnAt",
      header: "Returned",
      className: "whitespace-nowrap",
      render: (row) =>
        row.actualReturnAt ? (
          formatDateLabel(row.actualReturnAt)
        ) : row.status === "checked_out" ? (
          <span className="text-xs font-medium text-primary">Active</span>
        ) : (
          "—"
        ),
      exportValue: (row) => row.actualReturnAt ?? "",
    },
    {
      key: "status",
      header: "Status",
      render: (row) => <ToolCheckoutStatusBadge status={row.status} />,
      exportValue: (row) => toolCheckoutStatusLabels[row.status],
    },
    {
      key: "action",
      header: "Actions",
      render: (row) =>
        row.status === "checked_out" && onReturn ? (
          <button
            type="button"
            className={`${recordOutline} whitespace-nowrap px-3 text-xs`}
            onClick={(event) => {
              event.stopPropagation();
              onReturn(row);
            }}
          >
            Return Tool
          </button>
        ) : null,
    },
  ];
}

export function ToolCheckoutTable({
  checkouts,
  asOf,
  onOpen,
  onReturn,
}: {
  checkouts?: readonly ToolCheckoutRecord[];
  asOf?: string;
  onOpen: (record: ToolCheckoutRecord) => void;
  onReturn?: (record: ToolCheckoutRecord) => void;
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const query = search.trim().toLowerCase();
  const filtered = (checkouts ?? []).filter(
    (row) =>
      (!status || row.status === status) &&
      [row.assetName, row.assetNumber, row.checkedOutByName].some((value) =>
        (value ?? "").toLowerCase().includes(query),
      ),
  );
  const columns = checkoutColumns(asOf, onReturn);
  const visibleColumns = columns.filter(
    (column) => !hiddenColumns.includes(column.key),
  );
  const exportColumns = visibleColumns.filter((column) => column.exportValue);

  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">All Checkouts</h2>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <div className="w-full sm:w-36">
            <SelectField
              aria-label="Checkout status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              disabled={!checkouts}
              className="disabled:opacity-60"
            >
              <option value="">All Statuses</option>
              {Object.entries(toolCheckoutStatusLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </SelectField>
          </div>
          <label className="relative w-full sm:w-48">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              aria-label="Search checkouts"
              placeholder="Search..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              disabled={!checkouts}
              className={`${compactField} w-full pl-9 disabled:opacity-60`}
            />
          </label>
        </div>
      </header>
      <div className="flex flex-wrap justify-end gap-2 px-4 py-2">
        <details className="relative">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium hover:bg-accent wt-focus-ring">
            <SlidersHorizontal className="size-4" />
            Columns
          </summary>
          <div className="absolute right-0 top-full z-20 mt-1 min-w-40 space-y-1 rounded-lg border border-border bg-popover p-3 shadow-lg">
            {columns.map(({ key, header }) => (
              <label key={key} className="flex items-center gap-2 py-1 text-xs">
                <input
                  type="checkbox"
                  checked={!hiddenColumns.includes(key)}
                  disabled={key === "assetName"}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    setHiddenColumns((previous) =>
                      checked
                        ? previous.filter((column) => column !== key)
                        : [...previous, key],
                    );
                  }}
                  className="accent-primary"
                />
                {header}
              </label>
            ))}
          </div>
        </details>
        <button
          type="button"
          disabled={!filtered.length}
          className={`${recordOutline} border-transparent px-3 py-2 text-xs`}
          onClick={() =>
            downloadCsv("tool-checkouts.csv", [
              exportColumns.map((column) => column.header),
              ...filtered.map((row) =>
                exportColumns.map((column) => column.exportValue?.(row) ?? ""),
              ),
            ])
          }
        >
          <Download className="size-4" />
          Export
        </button>
      </div>
      <DataTable
        columns={visibleColumns}
        data={filtered}
        onRowClick={checkouts ? onOpen : undefined}
        empty={
          <RecordEmpty
            icon={<Hammer className="size-5" />}
            message={
              checkouts
                ? "No checkouts found"
                : "Tool Checkout data is not connected yet"
            }
            detail={
              checkouts
                ? query || status
                  ? "Try different filters."
                  : "Check out a tool to start tracking."
                : undefined
            }
          />
        }
      />
    </section>
  );
}
