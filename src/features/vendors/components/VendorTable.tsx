"use client";

import { useState } from "react";
import {
  Building2,
  Download,
  Search,
  SlidersHorizontal,
  Star,
} from "lucide-react";
import {
  compactField,
  DataTable,
  type TableColumn,
} from "@/components/ui/WorkspaceTable";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { downloadCsv } from "@/lib/download-csv";
import type { Vendor } from "../vendors.types";

type VendorColumn = TableColumn<Vendor> & {
  exportValue: (vendor: Vendor) => string | number;
};

function VendorRating({ rating }: { rating?: number }) {
  if (!rating || !Number.isFinite(rating) || rating < 0) return "—";

  return (
    <span
      role="img"
      aria-label={`${rating} out of 5 stars`}
      className="inline-flex items-center gap-0.5"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={`size-3 shrink-0 ${index < Math.round(rating) ? "fill-warning text-warning" : "text-muted-foreground/30"}`}
        />
      ))}
    </span>
  );
}

const columns: VendorColumn[] = [
  {
    key: "vendorCode",
    header: "Code",
    render: (vendor) => (
      <span className="whitespace-nowrap font-mono text-xs">
        {vendor.vendorCode || "—"}
      </span>
    ),
    exportValue: (vendor) => vendor.vendorCode ?? "",
  },
  {
    key: "name",
    header: "Vendor",
    render: (vendor) => (
      <div className="min-w-40">
        <p className="font-medium">{vendor.name}</p>
        {vendor.preferredCategories && (
          <p className="text-xs text-muted-foreground">
            {vendor.preferredCategories}
          </p>
        )}
      </div>
    ),
    exportValue: (vendor) => vendor.name,
  },
  {
    key: "primaryContactName",
    header: "Contact",
    render: (vendor) => vendor.primaryContactName || "—",
    exportValue: (vendor) => vendor.primaryContactName ?? "",
  },
  {
    key: "phone",
    header: "Phone",
    render: (vendor) => (
      <span className="whitespace-nowrap">{vendor.phone || "—"}</span>
    ),
    exportValue: (vendor) => vendor.phone ?? "",
  },
  {
    key: "email",
    header: "Email",
    render: (vendor) =>
      vendor.email ? (
        <a
          href={`mailto:${vendor.email}`}
          className="whitespace-nowrap text-xs text-primary hover:underline wt-focus-ring"
        >
          {vendor.email}
        </a>
      ) : (
        "—"
      ),
    exportValue: (vendor) => vendor.email ?? "",
  },
  {
    key: "leadTimeDays",
    header: "Lead Time",
    render: (vendor) => (
      <span className="whitespace-nowrap">
        {vendor.leadTimeDays ? `${vendor.leadTimeDays} days` : "—"}
      </span>
    ),
    exportValue: (vendor) => vendor.leadTimeDays ?? "",
  },
  {
    key: "rating",
    header: "Rating",
    render: (vendor) => <VendorRating rating={vendor.rating} />,
    exportValue: (vendor) => vendor.rating ?? "",
  },
  {
    key: "isActive",
    header: "Status",
    render: (vendor) => (
      <span
        className={`text-xs ${vendor.isActive ? "text-success" : "text-muted-foreground"}`}
      >
        {vendor.isActive ? "Active" : "Inactive"}
      </span>
    ),
    exportValue: (vendor) => (vendor.isActive ? "Active" : "Inactive"),
  },
];

export function VendorTable({
  vendors,
  onEdit,
}: {
  vendors?: readonly Vendor[];
  onEdit?: (vendor: Vendor) => void;
}) {
  const [search, setSearch] = useState("");
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const query = search.trim().toLowerCase();
  const filtered = (vendors ?? []).filter((vendor) =>
    [vendor.name, vendor.vendorCode, vendor.email].some((value) =>
      (value ?? "").toLowerCase().includes(query),
    ),
  );
  const visibleColumns = columns.filter(
    (column) => !hiddenColumns.includes(column.key),
  );

  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">All Vendors</h2>
        <label className="relative w-full sm:w-56">
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
          <input
            aria-label="Search vendors"
            placeholder="Search vendors..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            disabled={!vendors}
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
                  disabled={key === "name"}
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
            downloadCsv("vendors.csv", [
              visibleColumns.map((column) => column.header),
              ...filtered.map((vendor) =>
                visibleColumns.map((column) => column.exportValue(vendor)),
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
        onRowClick={onEdit}
        empty={
          <RecordEmpty
            icon={<Building2 className="size-5" />}
            message={
              vendors ? "No vendors found" : "Vendor data is not connected yet"
            }
            detail={
              vendors
                ? query
                  ? "Try a different search."
                  : "Create your first vendor to start managing supplier relationships."
                : undefined
            }
          />
        }
      />
    </section>
  );
}
