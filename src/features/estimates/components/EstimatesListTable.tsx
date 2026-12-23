import { useState } from "react";
import { Search } from "lucide-react";
import { compactField } from "@/components/ui/WorkspaceTable";
import { SelectField } from "@/components/ui/SelectField";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { formatDateLabel } from "@/lib/date";
import type { EstimateRecord } from "../estimates.types";
import {
  estimateStatusLabels,
  filterEstimates,
  formatEstimateMoney,
} from "../estimates.utils";
import { EstimateStatusBadge } from "./EstimateStatusBadge";
import { EstimateTable, type EstimateColumn } from "./EstimateTable";

const columns: EstimateColumn<EstimateRecord>[] = [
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
    render: (row) => row.customer,
    exportValue: (row) => row.customer,
  },
  {
    key: "title",
    header: "Title",
    render: (row) => row.title,
    exportValue: (row) => row.title,
  },
  {
    key: "version",
    header: "Ver",
    render: (row) => `v${row.version}`,
    exportValue: (row) => row.version,
  },
  {
    key: "total",
    header: "Amount",
    className: "text-right whitespace-nowrap",
    render: (row) => formatEstimateMoney(row.total),
    exportValue: (row) => row.total,
  },
  {
    key: "status",
    header: "Status",
    render: (row) => <EstimateStatusBadge status={row.status} />,
    exportValue: (row) => estimateStatusLabels[row.status],
  },
  {
    key: "preparedBy",
    header: "Prepared By",
    render: (row) => row.preparedBy ?? "—",
    exportValue: (row) => row.preparedBy ?? "",
  },
  {
    key: "expires",
    header: "Expires",
    className: "whitespace-nowrap",
    render: (row) => formatDateLabel(row.expirationDate ?? ""),
    exportValue: (row) => row.expirationDate ?? "",
  },
];

export function EstimatesListTable({
  records,
  onOpen,
}: {
  records?: readonly EstimateRecord[];
  onOpen?: (record: EstimateRecord) => void;
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  return (
    <EstimateTable
      title="All Estimates"
      columns={columns}
      rows={filterEstimates(records ?? [], search, status)}
      filename="estimates.csv"
      onOpen={onOpen}
      empty={
        <RecordEmpty
          message={
            records
              ? "No estimates found"
              : "Estimate data is not connected yet"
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
          <label className="relative min-w-40 flex-1 sm:w-52">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              aria-label="Search estimates"
              placeholder="Search estimates..."
              className={`${compactField} w-full pl-9`}
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              disabled={!records}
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
              {Object.entries(estimateStatusLabels).map(([key, label]) => (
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
