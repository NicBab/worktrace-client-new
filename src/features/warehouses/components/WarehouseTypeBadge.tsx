export const warehouseTypes = [
  {
    value: "main",
    label: "Main Warehouse",
    color: "border-primary/20 bg-primary/10 text-primary",
  },
  {
    value: "shop",
    label: "Shop",
    color: "border-border bg-secondary text-secondary-foreground",
  },
  {
    value: "truck_stock",
    label: "Truck Stock",
    color: "border-border bg-accent text-accent-foreground",
  },
  {
    value: "trailer",
    label: "Trailer",
    color: "border-border bg-accent text-accent-foreground",
  },
  {
    value: "remote_yard",
    label: "Remote Yard",
    color: "border-warning/20 bg-warning/10 text-warning",
  },
  {
    value: "job_site",
    label: "Job Site",
    color: "border-success/20 bg-success/10 text-success",
  },
  {
    value: "temporary",
    label: "Temporary",
    color: "border-border bg-muted text-muted-foreground",
  },
] as const;

export function getWarehouseTypeLabel(type: string) {
  return warehouseTypes.find(({ value }) => value === type)?.label ?? type;
}

export function WarehouseTypeBadge({ type }: { type: string }) {
  const config = warehouseTypes.find(({ value }) => value === type);
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium ${config?.color ?? "border-border bg-muted/30 text-muted-foreground"}`}
    >
      <span className="size-1.5 rounded-full bg-current opacity-80" />
      {getWarehouseTypeLabel(type) || "—"}
    </span>
  );
}
