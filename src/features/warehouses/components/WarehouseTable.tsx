"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Download, Search, SlidersHorizontal, Warehouse } from "lucide-react";
import {
  compactField,
  DataTable,
  type TableColumn,
} from "@/components/ui/WorkspaceTable";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { downloadCsv } from "@/lib/download-csv";
import type { Warehouse as WarehouseRecord } from "../warehouses.types";
import { getWarehouseTypeLabel, WarehouseTypeBadge } from "./WarehouseTypeBadge";

type WarehouseColumn = TableColumn<WarehouseRecord> & {
  exportValue: (warehouse: WarehouseRecord) => string;
};

function locationLabel(warehouse: WarehouseRecord) {
  return (
    [warehouse.city, warehouse.state].filter(Boolean).join(", ") ||
    warehouse.address ||
    ""
  );
}

const columns: WarehouseColumn[] = [
  {
    key: "code",
    header: "Code",
    render: (warehouse) => (
      <Link
        href={`/warehouses/${encodeURIComponent(warehouse.id)}`}
        className="font-mono text-xs hover:text-primary wt-focus-ring"
      >
        {warehouse.code}
      </Link>
    ),
    exportValue: (warehouse) => warehouse.code,
  },
  {
    key: "name",
    header: "Name",
    render: (warehouse) => (
      <div className="min-w-40">
        <p className="font-medium">{warehouse.name}</p>
        {warehouse.isDefault && (
          <p className="text-xs text-primary">Default</p>
        )}
      </div>
    ),
    exportValue: (warehouse) => warehouse.name,
  },
  {
    key: "warehouseType",
    header: "Type",
    render: (warehouse) => (
      <WarehouseTypeBadge type={warehouse.warehouseType} />
    ),
    exportValue: (warehouse) => getWarehouseTypeLabel(warehouse.warehouseType),
  },
  {
    key: "managerName",
    header: "Manager",
    render: (warehouse) => warehouse.managerName || "—",
    exportValue: (warehouse) => warehouse.managerName ?? "",
  },
  {
    key: "location",
    header: "Location",
    render: (warehouse) => (
      <span className="text-xs text-muted-foreground">
        {locationLabel(warehouse) || "—"}
      </span>
    ),
    exportValue: locationLabel,
  },
  {
    key: "status",
    header: "Status",
    render: (warehouse) => (
      <span
        className={`text-xs ${warehouse.status === "active" ? "text-success" : "text-muted-foreground"}`}
      >
        {warehouse.status === "active" ? "Active" : "Inactive"}
      </span>
    ),
    exportValue: (warehouse) =>
      warehouse.status === "active" ? "Active" : "Inactive",
  },
];

export function WarehouseTable({
  warehouses,
}: {
  warehouses?: readonly WarehouseRecord[];
}) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const query = search.trim().toLowerCase();
  const filtered = (warehouses ?? []).filter((warehouse) =>
    [warehouse.code, warehouse.name].some((value) =>
      value.toLowerCase().includes(query),
    ),
  );
  const visibleColumns = columns.filter(
    (column) => !hiddenColumns.includes(column.key),
  );

  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">All Warehouses</h2>
        <label className="relative w-full sm:w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            aria-label="Search warehouses"
            placeholder="Search..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            disabled={!warehouses}
            className={`${compactField} w-full pl-9 disabled:opacity-60`}
          />
        </label>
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
                  disabled={key === "code"}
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
          onClick={() =>
            downloadCsv("warehouses.csv", [
              visibleColumns.map((column) => column.header),
              ...filtered.map((warehouse) =>
                visibleColumns.map((column) => column.exportValue(warehouse)),
              ),
            ])
          }
          className={`${recordOutline} border-transparent px-3 py-2 text-xs`}
        >
          <Download className="size-4" />
          Export
        </button>
      </div>
      <DataTable
        columns={visibleColumns}
        data={filtered}
        onRowClick={(warehouse) =>
          router.push(`/warehouses/${encodeURIComponent(warehouse.id)}`)
        }
        empty={
          <RecordEmpty
            icon={<Warehouse className="size-5" />}
            message={
              warehouses
                ? "No warehouses found"
                : "Warehouse data is not connected yet"
            }
            detail={
              warehouses
                ? query
                  ? "Try a different search."
                  : "Create your first warehouse to start tracking inventory locations."
                : undefined
            }
          />
        }
      />
    </section>
  );
}
