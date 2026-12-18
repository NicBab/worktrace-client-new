import { Package } from "lucide-react";
import {
  DataTable,
  SectionCard,
  type TableColumn,
} from "@/components/ui/WorkspaceTable";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { formatDateLabel } from "@/lib/date";
import type { InventoryLot, InventorySerial } from "../inventory.types";

const serialColumns: TableColumn<InventorySerial>[] = [
  {
    key: "serial",
    header: "Serial #",
    render: (row) => (
      <span className="font-mono text-xs">{row.serialNumber}</span>
    ),
  },
  {
    key: "status",
    header: "Status",
    render: (row) => (
      <span className="capitalize">{row.status.replaceAll("_", " ")}</span>
    ),
  },
  {
    key: "warehouse",
    header: "Warehouse",
    render: (row) => row.warehouseName || "—",
  },
  {
    key: "bin",
    header: "Bin",
    render: (row) => row.binCode || "—",
  },
  {
    key: "received",
    header: "Received",
    render: (row) => formatDateLabel(row.receivedDate ?? ""),
  },
];

const lotColumns: TableColumn<InventoryLot>[] = [
  {
    key: "lot",
    header: "Lot #",
    render: (row) => (
      <span className="font-mono text-xs">{row.lotNumber}</span>
    ),
  },
  {
    key: "quantity",
    header: "Qty On Hand",
    render: (row) => row.quantityOnHand,
  },
  {
    key: "warehouse",
    header: "Warehouse",
    render: (row) => row.warehouseName || "—",
  },
  {
    key: "bin",
    header: "Bin",
    render: (row) => row.binCode || "—",
  },
  {
    key: "received",
    header: "Received",
    render: (row) => formatDateLabel(row.receivedDate ?? ""),
  },
  {
    key: "expiration",
    header: "Expires",
    render: (row) => formatDateLabel(row.expirationDate ?? ""),
  },
];

export function InventorySerials({
  serials,
}: {
  serials: readonly InventorySerial[];
}) {
  return (
    <SectionCard title="Serial Numbers">
      {serials.length ? (
        <DataTable columns={serialColumns} data={[...serials]} empty={null} />
      ) : (
        <RecordEmpty
          icon={<Package className="size-5" />}
          message="No serials tracked"
        />
      )}
    </SectionCard>
  );
}

export function InventoryLots({ lots }: { lots: readonly InventoryLot[] }) {
  return (
    <SectionCard title="Lots">
      {lots.length ? (
        <DataTable columns={lotColumns} data={[...lots]} empty={null} />
      ) : (
        <RecordEmpty
          icon={<Package className="size-5" />}
          message="No lots tracked"
        />
      )}
    </SectionCard>
  );
}
