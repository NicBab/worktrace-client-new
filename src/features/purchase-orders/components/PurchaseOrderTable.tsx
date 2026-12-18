"use client";

import { useState } from "react";
import { ClipboardList, Search } from "lucide-react";
import { compactField, DataTable } from "@/components/ui/WorkspaceTable";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { formatDateLabel } from "@/lib/date";
import type { PurchaseOrderRecord } from "../purchase-orders.types";
import { formatPurchaseOrderMoney } from "../purchase-orders.utils";
import { PurchaseOrderStatusBadge, purchaseOrderStatusLabels } from "./PurchaseOrderStatusBadge";
import { PurchaseOrderTableTools, type PurchaseOrderColumn } from "./PurchaseOrderTableTools";

const columns: PurchaseOrderColumn<PurchaseOrderRecord>[] = [
  {
    key: "poNumber",
    header: "PO #",
    render: (order) => <span className="whitespace-nowrap font-mono text-xs">{order.poNumber}</span>,
    exportValue: (order) => order.poNumber
  },
  {
    key: "job",
    header: "Job",
    render: (order) => <span className="text-muted-foreground">{order.jobNumber ?? "General"}</span>,
    exportValue: (order) => order.jobNumber ?? "General"
  },
  {
    key: "vendor",
    header: "Vendor",
    render: (order) => <span className="font-medium">{order.vendorName}</span>,
    exportValue: (order) => order.vendorName
  },
  {
    key: "requester",
    header: "Requested By",
    render: (order) => order.requesterName ?? "—",
    exportValue: (order) => order.requesterName ?? ""
  },
  {
    key: "warehouse",
    header: "Warehouse",
    render: (order) => order.warehouseName ?? "—",
    exportValue: (order) => order.warehouseName ?? ""
  },
  {
    key: "date",
    header: "Expected",
    render: (order) => <span className="whitespace-nowrap">{formatDateLabel(order.expectedDate ?? "")}</span>,
    exportValue: (order) => order.expectedDate ?? ""
  },
  {
    key: "total",
    header: "Total",
    render: (order) => formatPurchaseOrderMoney(order.total),
    exportValue: (order) => order.total
  },
  {
    key: "status",
    header: "Status",
    render: (order) => <PurchaseOrderStatusBadge status={order.status} />,
    exportValue: (order) => purchaseOrderStatusLabels[order.status]
  },
];

export function PurchaseOrderTable({ orders, onOpen }: {
  orders?: readonly PurchaseOrderRecord[];
  onOpen?: (order: PurchaseOrderRecord) => void;
}) {
  const [search, setSearch] = useState("");
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const visible = columns.filter((column) => !hiddenColumns.includes(column.key));
  const query = search.trim().toLowerCase();
  const filtered = (orders ?? []).filter((order) => [
    order.poNumber,
    order.jobNumber ?? "General",
    order.vendorName,
    order.requesterName,
    order.warehouseName,
    purchaseOrderStatusLabels[order.status]
  ].some((value) => (value ?? "").toLowerCase().includes(query)));
  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">All Purchase Orders</h2>
        <label className="relative w-full sm:w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            aria-label="Search purchase orders"
            placeholder="Search POs..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            disabled={!orders}
            className={`${compactField} w-full pl-9 disabled:opacity-60`}
          />
        </label>
      </header>
      <PurchaseOrderTableTools
        columns={columns}
        rows={filtered}
        filename="purchase-orders.csv"
        requiredKey="poNumber"
        hiddenColumns={hiddenColumns}
        onToggle={(key, checked) => setHiddenColumns((previous) => checked ? previous.filter((column) => column !== key) : [...previous, key])}
      />
      <DataTable
        columns={visible}
        data={filtered}
        onRowClick={onOpen}
        empty={<RecordEmpty
          icon={<ClipboardList className="size-5" />}
          message={orders ? "No purchase orders found" : "Purchase order data is not connected yet"}
          detail={orders && query ? "Try a different search." : undefined}
        />}
      />
    </section>
  );
}
