import { SectionCard } from "@/components/ui/WorkspaceTable";
import { formatDateLabel } from "@/lib/date";
import type { Asset } from "../assets.types";
import { assetLabel, formatAssetMoney } from "../assets.utils";
import { AssetCategoryBadge } from "./AssetStatusBadge";

export function getAssetInformation(asset: Asset): [string, string | number][] {
  const fields: [string, string | number | undefined][] = [
    ["Asset Number", asset.assetNumber],
    ["Asset Tag", asset.assetTag],
    ["Category", assetLabel(asset.category)],
    ["Subcategory", asset.subcategory],
    ["Manufacturer", asset.manufacturer],
    ["Model", asset.model],
    ["Year", asset.year],
    ["Serial Number", asset.serialNumber],
    ["VIN", asset.vin],
    ["Current Location", asset.currentLocation],
    ["Purchase Date", asset.purchaseDate ? formatDateLabel(asset.purchaseDate) : undefined],
    ["Purchase Cost", asset.purchaseCost === undefined ? undefined : formatAssetMoney(asset.purchaseCost)],
    ["Current Value", asset.currentValue === undefined ? undefined : formatAssetMoney(asset.currentValue)],
    ["Warranty Expiry", asset.warrantyExpiry ? formatDateLabel(asset.warrantyExpiry) : undefined],
  ];
  return fields.filter(
    (field): field is [string, string | number] =>
      field[1] !== undefined && field[1] !== "",
  );
}

export function AssetInformation({ asset }: { asset: Asset; }) {
  return (
    <div className="space-y-3">
      <SectionCard title="Asset Information">
        <dl className="divide-y divide-border">
          {getAssetInformation(asset).map(([label, value]) => (
            <div
              key={label}
              className="flex items-start justify-between gap-4 px-4 py-2.5 text-sm"
            >
              <dt className="shrink-0 text-muted-foreground">{label}</dt>
              <dd className="min-w-0 break-words text-right font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </SectionCard>
      <div className="flex flex-wrap gap-2">
        <AssetCategoryBadge category={asset.category} />
        {asset.assignedMemberName && (
          <span className="rounded-md border border-border px-2 py-0.5 text-xs">
            Assigned: {asset.assignedMemberName}
          </span>
        )}
        {asset.assignedWarehouseName && (
          <span className="rounded-md border border-border px-2 py-0.5 text-xs">
            At: {asset.assignedWarehouseName}
          </span>
        )}
      </div>
    </div>
  );
}
