"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Grid3X3, Package } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { DataTable, type TableColumn } from "@/components/ui/WorkspaceTable";
import type { WarehouseBin, WarehouseStockedItem } from "../warehouses.types";

const binColumns: TableColumn<WarehouseBin>[] = [
  {
    key: "fullBinCode",
    header: "Bin Code",
    render: (bin) => (
      <span className="font-mono text-xs font-medium">{bin.fullBinCode}</span>
    ),
  },
  { key: "aisle", header: "Aisle", render: (bin) => bin.aisle || "—" },
  { key: "rack", header: "Rack", render: (bin) => bin.rack || "—" },
  { key: "shelf", header: "Shelf", render: (bin) => bin.shelf || "—" },
  { key: "bin", header: "Bin", render: (bin) => bin.bin || "—" },
  { key: "capacity", header: "Capacity", render: (bin) => bin.capacity ?? "—" },
];

const stockColumns: TableColumn<WarehouseStockedItem>[] = [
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
  },
  {
    key: "name",
    header: "Name",
    render: (item) => <span className="font-medium">{item.name}</span>,
  },
  {
    key: "onHand",
    header: "On Hand",
    render: (item) => (
      <span className="font-medium tabular-nums">{item.onHand}</span>
    ),
  },
  {
    key: "unitOfMeasure",
    header: "UoM",
    render: (item) => (
      <span className="text-xs text-muted-foreground">{item.unitOfMeasure}</span>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (item) => (
      <span className="text-xs">{item.status || "—"}</span>
    ),
  },
];

export function WarehouseStorage({
  bins,
  stockedItems,
  canManage,
  onManageBins,
}: {
  bins: readonly WarehouseBin[];
  stockedItems: readonly WarehouseStockedItem[];
  canManage: boolean;
  onManageBins: () => void;
}) {
  const router = useRouter();
  const items = stockedItems.filter((item) => item.onHand > 0);
  const actionTitle = canManage
    ? undefined
    : "Warehouse API is not connected yet";

  return (
    <>
      <section className="wt-surface">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div>
            <h2 className="text-sm font-medium">Bin Locations</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {bins.length} bins configured
            </p>
          </div>
          <button
            type="button"
            className={`${recordOutline} text-xs`}
            disabled={!canManage}
            title={actionTitle}
            onClick={onManageBins}
          >
            <Grid3X3 className="size-4" />
            Manage Bins
          </button>
        </header>
        {bins.length ? (
          <DataTable columns={binColumns} data={[...bins]} empty={null} />
        ) : (
          <>
            <RecordEmpty
              icon={<Grid3X3 className="size-5" />}
              message="No bin locations"
              detail="Add bin locations to track stock at a granular level."
            />
            <div className="-mt-8 flex justify-center pb-12">
              <Button
                className="text-xs"
                disabled={!canManage}
                title={actionTitle}
                onClick={onManageBins}
              >
                Manage Bins
              </Button>
            </div>
          </>
        )}
      </section>
      <section className="wt-surface">
        <header className="border-b border-border px-4 py-3">
          <h2 className="text-sm font-medium">Stocked Items</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {items.length} items with on-hand stock
          </p>
        </header>
        {items.length ? (
          <DataTable
            columns={stockColumns}
            data={items}
            onRowClick={(item) =>
              router.push(`/inventory/${encodeURIComponent(item.id)}`)
            }
            empty={null}
          />
        ) : (
          <RecordEmpty
            icon={<Package className="size-5" />}
            message="No stocked items"
            detail="Items with this warehouse as default will appear here."
          />
        )}
      </section>
    </>
  );
}
