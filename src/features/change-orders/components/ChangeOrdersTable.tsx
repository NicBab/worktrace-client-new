"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import {
  ExportableTable,
  type ExportableColumn,
} from "@/components/ui/ExportableTable";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { compactField } from "@/components/ui/WorkspaceTable";
import { formatCurrency } from "@/lib/format-currency";
import type { ChangeOrderRecord } from "../change-orders.types";
import {
  changeOrderStatusLabels,
  filterChangeOrders,
} from "../change-orders.utils";
import { ChangeOrderStatusBadge } from "./ChangeOrderStatusBadge";

const columns: ExportableColumn<ChangeOrderRecord>[] = [
  {
    key: "number",
    header: "Number",
    render: (r) => (
      <span className="whitespace-nowrap font-medium text-primary">
        {r.number}
      </span>
    ),
    exportValue: (r) => r.number,
  },
  {
    key: "customer",
    header: "Customer",
    render: (r) => r.customer ?? "",
    exportValue: (r) => r.customer ?? "",
  },
  {
    key: "project",
    header: "Project",
    render: (r) => r.project,
    exportValue: (r) => r.project,
  },
  {
    key: "title",
    header: "Title",
    render: (r) => r.title,
    exportValue: (r) => r.title,
  },
  {
    key: "version",
    header: "Ver",
    render: (r) => `v${r.version}`,
    exportValue: (r) => r.version,
  },
  {
    key: "priceImpact",
    header: "Price Impact",
    className: "text-right whitespace-nowrap",
    render: (r) => formatCurrency(r.priceImpact),
    exportValue: (r) => r.priceImpact,
  },
  {
    key: "status",
    header: "Status",
    render: (r) => <ChangeOrderStatusBadge status={r.status} />,
    exportValue: (r) => changeOrderStatusLabels[r.status],
  },
  {
    key: "reason",
    header: "Reason",
    render: (r) => r.reason,
    exportValue: (r) => r.reason,
  },
];

export function ChangeOrdersTable({
  records,
  onOpen,
}: {
  records?: readonly ChangeOrderRecord[];
  onOpen?: (record: ChangeOrderRecord) => void;
}) {
  const [search, setSearch] = useState("");
  return (
    <ExportableTable
      title="All Change Orders"
      columns={columns}
      rows={filterChangeOrders(records ?? [], search)}
      filename="change-orders.csv"
      onOpen={onOpen}
      empty={
        <RecordEmpty
          message={
            records
              ? "No change orders found"
              : "Change order data is not connected yet"
          }
        />
      }
      controls={
        <label className="relative w-full sm:w-60">
          <Search
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
          />
          <input
            aria-label="Search change orders"
            placeholder="Search change orders..."
            className={`${compactField} w-full pl-9`}
            value={search}
            disabled={!records}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      }
    />
  );
}
