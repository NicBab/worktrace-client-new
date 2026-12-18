import { Clock, MapPin, Truck, Warehouse } from "lucide-react";
import type { Warehouse as WarehouseRecord } from "../warehouses.types";

export function WarehouseMetrics({
  warehouses,
}: {
  warehouses?: readonly WarehouseRecord[];
}) {
  const metrics = [
    {
      label: "Warehouses",
      value: warehouses?.length,
      icon: Warehouse,
      color: "text-primary",
    },
    {
      label: "Active",
      value: warehouses?.filter((warehouse) => warehouse.status === "active")
        .length,
      icon: MapPin,
      color: "text-emerald-400 [.theme-light_&]:text-emerald-600",
    },
    {
      label: "Inactive",
      value: warehouses?.filter((warehouse) => warehouse.status !== "active")
        .length,
      icon: Clock,
      color: "text-muted-foreground",
    },
    {
      label: "Mobile Stock",
      value: warehouses?.filter((warehouse) =>
        ["truck_stock", "trailer"].includes(warehouse.warehouseType),
      ).length,
      icon: Truck,
      color: "text-violet-400 [.theme-light_&]:text-violet-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {metrics.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="wt-surface space-y-1.5 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <Icon className={`size-4 shrink-0 ${color}`} />
          </div>
          <p className="text-2xl font-semibold tracking-tight tabular-nums">
            {value ?? "—"}
          </p>
        </div>
      ))}
    </div>
  );
}
