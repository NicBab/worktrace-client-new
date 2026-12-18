import { DollarSign, Package, Truck, Wrench } from "lucide-react";
import type { Asset } from "../assets.types";
import { formatAssetMoney } from "../assets.utils";

export function AssetMetrics({
  assets,
  previewBookValue,
}: {
  assets?: readonly Asset[];
  previewBookValue?: number;
}) {
  const bookValue =
    previewBookValue ??
    (assets
      ? assets.reduce(
        (sum, asset) => sum + (asset.currentValue ?? asset.purchaseCost ?? 0),
        0,
      )
      : undefined);
  const metrics = [
    { label: "Total Assets", value: assets?.length, icon: Truck, color: "text-primary" },
    {
      label: "Available",
      value: assets?.filter((asset) => asset.status === "available").length,
      icon: Package,
      color: "text-emerald-400 [.theme-light_&]:text-emerald-600",
    },
    {
      label: "In Maintenance",
      value: assets?.filter((asset) => ["maintenance", "calibration"].includes(asset.status)).length,
      icon: Wrench,
      color: "text-amber-400 [.theme-light_&]:text-amber-600",
    },
    {
      label: "Book Value",
      value: formatAssetMoney(bookValue),
      icon: DollarSign,
      color: "text-muted-foreground"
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
