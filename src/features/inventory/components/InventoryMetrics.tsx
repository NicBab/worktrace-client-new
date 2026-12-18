import { AlertTriangle, DollarSign, Layers, PackageX } from "lucide-react";
import type { InventoryItem } from "../inventory.types";
import {
  getStockStatus,
  InventoryAbcBadge,
  InventoryStockBadge,
} from "./InventoryStatusBadge";
import { SectionCard } from "@/components/ui/WorkspaceTable";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function InventoryMetrics({
  items,
}: {
  items?: readonly InventoryItem[];
}) {
  const metrics = [
    {
      label: "Total Items",
      value: items?.length,
      icon: Layers,
      color: "bg-primary/10 text-primary ring-primary/15",
    },
    {
      label: "Inventory Value",
      value: items
        ? currency.format(
            items.reduce(
              (sum, item) =>
                sum + (item.trackQuantity ? item.onHand * item.standardCost : 0),
              0,
            ),
          )
        : undefined,
      icon: DollarSign,
      color: "bg-primary/10 text-primary ring-primary/15",
    },
    {
      label: "Low Stock",
      value: items?.filter((item) =>
        ["Low Stock", "Below Min"].includes(getStockStatus(item)),
      ).length,
      icon: AlertTriangle,
      color: "bg-warning/10 text-warning ring-warning/15",
    },
    {
      label: "Out of Stock",
      value: items?.filter((item) => getStockStatus(item) === "Out of Stock")
        .length,
      icon: PackageX,
      color: "bg-destructive/10 text-destructive ring-destructive/15",
    },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {metrics.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="wt-surface flex items-center gap-3 p-4">
          <div
            className={`grid size-9 shrink-0 place-items-center rounded-lg ring-1 ${color}`}
          >
            <Icon className="size-4" />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <p className="text-xl font-semibold tracking-tight tabular-nums">
              {value ?? "—"}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

export function InventoryItemMetrics({ item }: { item: InventoryItem }) {
  const quantities = [
    { label: "On Hand", value: item.onHand, color: "" },
    { label: "Allocated", value: item.allocated, color: "text-primary" },
    { label: "Reserved", value: item.reserved, color: "text-primary" },
    { label: "Available", value: item.available, color: "text-success" },
  ];
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-5">
      {quantities.map(({ label, value, color }) => (
        <SectionCard key={label} title={label}>
          <div className="px-4 py-3">
            <p className={`text-2xl font-semibold tabular-nums ${color}`}>
              {item.trackQuantity ? value : "—"}
            </p>
            <p className="text-xs text-muted-foreground">{item.unitOfMeasure}</p>
          </div>
        </SectionCard>
      ))}
      <SectionCard title="Status">
        <div className="flex flex-col items-start gap-2 px-4 py-3">
          <InventoryStockBadge item={item} />
          <InventoryAbcBadge classification={item.abcClassification} />
        </div>
      </SectionCard>
    </div>
  );
}
