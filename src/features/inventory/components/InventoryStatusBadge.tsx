import type {
  AbcClassification,
  InventoryItem,
  InventoryStockStatus,
} from "../inventory.types";

export function getStockStatus(item: InventoryItem): InventoryStockStatus {
  if (!item.trackQuantity) return "Non-stock";
  if (item.onHand <= 0) return "Out of Stock";
  if (item.reorderPoint > 0 && item.onHand <= item.reorderPoint)
    return "Low Stock";
  if (item.minimumStock > 0 && item.onHand <= item.minimumStock)
    return "Below Min";
  return "In Stock";
}

const stockStyles = {
  "In Stock":
    "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 [.theme-light_&]:text-emerald-700",
  "Low Stock":
    "border-amber-500/20 bg-amber-500/10 text-amber-400 [.theme-light_&]:text-amber-700",
  "Below Min":
    "border-amber-500/20 bg-amber-500/10 text-amber-400 [.theme-light_&]:text-amber-700",
  "Out of Stock":
    "border-rose-500/20 bg-rose-500/10 text-rose-400 [.theme-light_&]:text-rose-700",
  "Non-stock": "border-border bg-muted text-muted-foreground",
} satisfies Record<InventoryStockStatus, string>;

const abcStyles: Record<AbcClassification, string> = {
  A: stockStyles["Out of Stock"],
  B: stockStyles["Low Stock"],
  C: stockStyles["Non-stock"],
};

function InventoryBadge({ label, style }: { label: string; style: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium ${style}`}
    >
      <span className="size-1.5 rounded-full bg-current opacity-80" />
      {label}
    </span>
  );
}

export function InventoryStockBadge({ item }: { item: InventoryItem }) {
  const status = getStockStatus(item);
  return <InventoryBadge label={status} style={stockStyles[status]} />;
}

export function InventoryAbcBadge({
  classification,
}: {
  classification: AbcClassification;
}) {
  return (
    <InventoryBadge label={classification} style={abcStyles[classification]} />
  );
}
