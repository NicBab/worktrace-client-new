"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Download, Package, Search, SlidersHorizontal } from "lucide-react";
import {
  compactField,
  DataTable,
  type TableColumn,
} from "@/components/ui/WorkspaceTable";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { downloadCsv } from "@/lib/download-csv";
import type { InventoryItem } from "../inventory.types";
import {
  getStockStatus,
  InventoryAbcBadge,
  InventoryStockBadge,
} from "./InventoryStatusBadge";

type InventoryColumn = TableColumn<InventoryItem> & {
  exportValue: (item: InventoryItem) => string | number;
};

const columns: InventoryColumn[] = [
  {
    key: "itemNumber",
    header: "Item #",
    render: (item) => (
      <Link
        href={`/inventory/${encodeURIComponent(item.id)}`}
        className="font-mono text-xs hover:text-primary wt-focus-ring"
      >
        {item.itemNumber}
      </Link>
    ),
    exportValue: (item) => item.itemNumber,
  },
  {
    key: "name",
    header: "Name",
    render: (item) => (
      <div className="min-w-40">
        <p className="font-medium">{item.name}</p>
        <p className="text-xs text-muted-foreground">
          {[item.manufacturer, item.manufacturerPartNumber]
            .filter(Boolean)
            .join(" ")}
        </p>
      </div>
    ),
    exportValue: (item) => item.name,
  },
  {
    key: "category",
    header: "Category",
    render: (item) => item.categoryName || "—",
    exportValue: (item) => item.categoryName ?? "",
  },
  {
    key: "onHand",
    header: "On Hand",
    render: (item) => (
      <span className={`font-medium tabular-nums ${item.onHand <= 0 ? "text-destructive" : ""}`}>
        {item.trackQuantity ? item.onHand : "—"}
      </span>
    ),
    exportValue: (item) => (item.trackQuantity ? item.onHand : ""),
  },
  {
    key: "available",
    header: "Available",
    render: (item) => (
      <span className={`tabular-nums ${item.available <= 0 ? "text-muted-foreground" : ""}`}>
        {item.trackQuantity ? item.available : "—"}
      </span>
    ),
    exportValue: (item) => (item.trackQuantity ? item.available : ""),
  },
  {
    key: "uom",
    header: "UoM",
    render: (item) => (
      <span className="text-xs text-muted-foreground">{item.unitOfMeasure}</span>
    ),
    exportValue: (item) => item.unitOfMeasure,
  },
  {
    key: "status",
    header: "Status",
    render: (item) => <InventoryStockBadge item={item} />,
    exportValue: getStockStatus,
  },
  {
    key: "abc",
    header: "ABC",
    render: (item) => (
      <InventoryAbcBadge classification={item.abcClassification} />
    ),
    exportValue: (item) => item.abcClassification,
  },
];

export function InventoryItemTable({
  items,
}: {
  items?: readonly InventoryItem[];
}) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const query = search.trim().toLowerCase();
  const filtered = (items ?? []).filter((item) =>
    [
      item.itemNumber,
      item.name,
      item.categoryName,
      item.manufacturer,
      item.manufacturerPartNumber,
      item.vendorPartNumber,
      item.barcode,
      item.upc,
    ].some((value) => value?.toLowerCase().includes(query)),
  );
  const visibleColumns = columns.filter(
    (column) => !hiddenColumns.includes(column.key),
  );

  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">Item Master</h2>
        <label className="relative w-full sm:w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            aria-label="Search items"
            placeholder="Search items…"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            disabled={!items}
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
                  disabled={key === "itemNumber"}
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
            downloadCsv("inventory.csv", [
              visibleColumns.map((column) => column.header),
              ...filtered.map((item) =>
                visibleColumns.map((column) => column.exportValue(item)),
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
        onRowClick={(item) =>
          router.push(`/inventory/${encodeURIComponent(item.id)}`)
        }
        empty={
          <RecordEmpty
            icon={<Package className="size-5" />}
            message={
              !items ? "Inventory data is not connected yet" : "No items found"
            }
            detail={
              !items
                ? undefined
                : search
                  ? "Try a different search term."
                  : "Create your first inventory item to get started."
            }
          />
        }
      />
    </section>
  );
}
