import { SectionCard } from "@/components/ui/WorkspaceTable";
import type { InventoryItem } from "../inventory.types";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function getItemInformation(item: InventoryItem) {
  const fields: [string, string | undefined][] = [
    ["Item Number", item.itemNumber],
    ["Description", item.description],
    ["Category", item.categoryName],
    ["Subcategory", item.subcategory],
    ["Brand", item.brand],
    ["Model", item.model],
    ["Manufacturer", item.manufacturer],
    ["Mfr Part #", item.manufacturerPartNumber],
    ["Vendor Part #", item.vendorPartNumber],
    ["UPC", item.upc],
    ["Barcode", item.barcode],
    ["Unit of Measure", item.unitOfMeasure],
    ["Standard Cost", currency.format(item.standardCost)],
    ["Preferred Vendor", item.preferredVendorName],
    ["Lead Time", item.leadTimeDays ? `${item.leadTimeDays} days` : "—"],
  ];
  return fields.filter(
    (field): field is [string, string] => Boolean(field[1]),
  );
}

export function InventoryItemInformation({ item }: { item: InventoryItem }) {
  const flags = [
    { label: "Track Quantity", enabled: item.trackQuantity },
    { label: "Track Serial", enabled: item.trackSerial },
    { label: "Track Lot", enabled: item.trackLot },
    { label: "Has Expiration", enabled: item.hasExpiration },
    { label: "Hazmat", enabled: item.hazmat },
  ];
  return (
    <div className="space-y-3">
      <SectionCard title="Item Information">
        <dl className="divide-y divide-border">
          {getItemInformation(item).map(([label, value]) => (
            <div
              key={label}
              className="flex items-start justify-between gap-4 px-4 py-2.5 text-sm"
            >
              <dt className="shrink-0 text-muted-foreground">{label}</dt>
              <dd className="min-w-0 break-words text-right font-medium">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      </SectionCard>
      <div className="flex flex-wrap gap-2">
        {flags
          .filter((flag) => flag.enabled)
          .map(({ label }) => (
            <span
              key={label}
              className={`rounded-md border px-2 py-1 text-xs ${label === "Hazmat" ? "border-destructive/30 text-destructive" : "border-border"}`}
            >
              {label}
            </span>
          ))}
      </div>
    </div>
  );
}
