"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Download, Search, SlidersHorizontal, Truck } from "lucide-react";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { compactField, DataTable, type TableColumn } from "@/components/ui/WorkspaceTable";
import { downloadCsv } from "@/lib/download-csv";
import type { Asset } from "../assets.types";
import { assetCategories, assetLabel, formatAssetMoney, getAssetAssignee } from "../assets.utils";
import { AssetCategoryBadge, AssetStatusBadge } from "./AssetStatusBadge";

type AssetColumn = TableColumn<Asset> & {
  exportValue: (asset: Asset) => string | number;
};

const columns: AssetColumn[] = [
  {
    key: "assetNumber",
    header: "Asset #",
    render: (asset) => (
      <Link
        href={`/assets/${encodeURIComponent(asset.id)}`}
        className="whitespace-nowrap font-mono text-xs hover:text-primary wt-focus-ring"
      >
        {asset.assetNumber}
      </Link>
    ),
    exportValue: (asset) => asset.assetNumber,
  },
  {
    key: "name",
    header: "Name",
    render: (asset) => (
      <div className="min-w-40">
        <p className="font-medium">{asset.name}</p>
        <p className="text-xs text-muted-foreground">
          {[asset.manufacturer, asset.model].filter(Boolean).join(" ")}
        </p>
      </div>
    ),
    exportValue: (asset) => asset.name,
  },
  {
    key: "category",
    header: "Category",
    render: (asset) => <AssetCategoryBadge category={asset.category} />,
    exportValue: (asset) => assetLabel(asset.category),
  },
  {
    key: "status",
    header: "Status",
    render: (asset) => <AssetStatusBadge status={asset.status} />,
    exportValue: (asset) => assetLabel(asset.status),
  },
  {
    key: "assignee",
    header: "Assigned To",
    render: (asset) => getAssetAssignee(asset) || "—",
    exportValue: (asset) => getAssetAssignee(asset) ?? "",
  },
  {
    key: "currentLocation",
    header: "Location",
    render: (asset) => asset.currentLocation || "—",
    exportValue: (asset) => asset.currentLocation ?? "",
  },
  {
    key: "purchaseCost",
    header: "Cost",
    className: "whitespace-nowrap tabular-nums",
    render: (asset) => formatAssetMoney(asset.purchaseCost),
    exportValue: (asset) => asset.purchaseCost ?? "",
  },
];

export function AssetTable({ assets }: { assets?: readonly Asset[]; }) {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const query = search.trim().toLowerCase();
  const filtered = (assets ?? []).filter(
    (asset) =>
      (!category || asset.category === category) &&
      [
        asset.assetNumber,
        asset.name,
        asset.assetTag,
        asset.serialNumber,
        asset.manufacturer,
        asset.model,
        asset.currentLocation,
        getAssetAssignee(asset),
      ].some((value) => value?.toLowerCase().includes(query)),
  );
  const visibleColumns = columns.filter(
    (column) => !hiddenColumns.includes(column.key),
  );

  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">All Assets</h2>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <select
            aria-label="Asset category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            disabled={!assets}
            className={`${compactField} w-full disabled:opacity-60 sm:w-40`}
          >
            <option value="">All Categories</option>
            {assetCategories.map((value) => (
              <option key={value} value={value}>
                {assetLabel(value)}
              </option>
            ))}
          </select>
          <label className="relative w-full sm:w-48">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              aria-label="Search assets"
              placeholder="Search..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              disabled={!assets}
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
                  disabled={key === "assetNumber"}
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
            downloadCsv("assets.csv", [
              visibleColumns.map((column) => column.header),
              ...filtered.map((asset) =>
                visibleColumns.map((column) => column.exportValue(asset)),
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
        onRowClick={(asset) => router.push(`/assets/${encodeURIComponent(asset.id)}`)}
        empty={
          <RecordEmpty
            icon={<Truck className="size-5" />}
            message={!assets ? "Assets data is not connected yet" : "No assets found"}
            detail={
              !assets
                ? undefined
                : search || category
                  ? "Try different filters."
                  : "Register your first asset to start tracking."
            }
          />
        }
      />
    </section>
  );
}
