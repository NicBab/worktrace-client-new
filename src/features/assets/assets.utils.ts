import type { Asset, AssetCategory, AssetStatus } from "./assets.types";

export const assetCategories: readonly AssetCategory[] = [
  "vehicle",
  "trailer",
  "heavy_equipment",
  "equipment",
  "tool",
  "electronics",
  "test_equipment",
  "facility",
  "rental",
  "customer_asset",
];

export const assetStatuses: readonly AssetStatus[] = [
  "available",
  "assigned",
  "in_use",
  "maintenance",
  "calibration",
  "out_of_service",
  "lost",
  "retired",
  "disposed",
  "rental",
];

export function isAssetCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return (
    Number.isFinite(date.getTime()) &&
    date.toISOString().slice(0, 10) === value
  );
}

export function assetLabel(value: string): string {
  return value
    .replace(/_/g, " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatAssetMoney(value?: number): string {
  return value === undefined ? "—" : currency.format(value);
}

export function getAssetAssignee(asset: Asset): string | undefined {
  return (
    asset.assignedMemberName ||
    asset.assignedCrewName ||
    asset.assignedWorkOrderNumber ||
    asset.assignedProjectName ||
    asset.assignedWarehouseName ||
    asset.assignedVehicleName
  );
}
