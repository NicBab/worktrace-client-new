"use client";

import { useState } from "react";
import { FormDialog } from "@/components/ui/FormDialog";
import type { Asset } from "../assets.types";
import {
  assetCategories,
  assetLabel,
  assetStatuses,
  isAssetCalendarDate,
} from "../assets.utils";
import {
  AssetFormActions,
  AssetInput,
  AssetSelect,
  AssetTextarea,
  type AssetFormFeedback,
} from "./AssetFormFields";

type AssetFormDialogProps = {
  onClose: () => void;
} & (
  | { asset: Asset; assetNumber?: never }
  | { asset?: never; assetNumber: string }
);

export function AssetFormDialog({
  asset,
  assetNumber,
  onClose,
}: AssetFormDialogProps) {
  const [status, setStatus] = useState<AssetFormFeedback | null>(null);

  return (
    <FormDialog
      title={asset ? "Edit Asset" : "New Asset"}
      className="max-w-2xl"
      onClose={onClose}
    >
      <form
        className="mt-5 space-y-4"
        onChange={() => setStatus(null)}
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const field = (name: string) => String(form.get(name) ?? "").trim();
          const year = field("year");
          const cost = field("purchaseCost");
          const purchaseDate = field("purchaseDate");
          const warrantyExpiry = field("warrantyExpiry");

          if (!field("assetNumber") || !field("name")) {
            setStatus({
              message: "Enter an asset number and name.",
              error: true,
            });
            return;
          }

          if (
            !assetCategories.some((value) => value === field("category")) ||
            !assetStatuses.some((value) => value === field("status"))
          ) {
            setStatus({
              message: "Select a valid category and status.",
              error: true,
            });
            return;
          }

          if (
            (year && (!Number.isInteger(Number(year)) || Number(year) <= 0)) ||
            (cost && (!Number.isFinite(Number(cost)) || Number(cost) < 0))
          ) {
            setStatus({
              message: "Enter a valid year and non-negative purchase cost.",
              error: true,
            });
            return;
          }

          if (
            (purchaseDate && !isAssetCalendarDate(purchaseDate)) ||
            (warrantyExpiry && !isAssetCalendarDate(warrantyExpiry))
          ) {
            setStatus({
              message: "Enter valid purchase and warranty dates.",
              error: true,
            });
            return;
          }

          setStatus({
            message: asset
              ? "Development preview — no asset changes have been saved."
              : "Development preview — no asset has been created.",
            error: false,
          });
        }}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <AssetInput
            label="Asset Number *"
            name="assetNumber"
            defaultValue={asset?.assetNumber ?? assetNumber}
            required
          />
          <AssetInput
            label="Asset Tag"
            name="assetTag"
            defaultValue={asset?.assetTag ?? ""}
            placeholder="Barcode/QR tag"
          />
        </div>
        <AssetInput
          label="Name *"
          name="name"
          defaultValue={asset?.name ?? ""}
          placeholder="e.g., Ford F-250, Milwaukee M18 Drill"
          required
        />
        <AssetTextarea
          label="Description"
          name="description"
          defaultValue={asset?.description ?? ""}
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <AssetSelect
            label="Category"
            name="category"
            defaultValue={asset?.category ?? "tool"}
          >
            {assetCategories.map((category) => (
              <option key={category} value={category}>
                {assetLabel(category)}
              </option>
            ))}
          </AssetSelect>
          <AssetInput
            label="Subcategory"
            name="subcategory"
            defaultValue={asset?.subcategory ?? ""}
          />
          <AssetSelect
            label="Status"
            name="status"
            defaultValue={asset?.status ?? "available"}
          >
            {assetStatuses.map((value) => (
              <option key={value} value={value}>
                {assetLabel(value)}
              </option>
            ))}
          </AssetSelect>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <AssetInput
            label="Manufacturer"
            name="manufacturer"
            defaultValue={asset?.manufacturer ?? ""}
          />
          <AssetInput
            label="Model"
            name="model"
            defaultValue={asset?.model ?? ""}
          />
          <AssetInput
            label="Year"
            name="year"
            type="number"
            min={1}
            step={1}
            defaultValue={asset?.year}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <AssetInput
            label="Serial Number"
            name="serialNumber"
            defaultValue={asset?.serialNumber ?? ""}
          />
          <AssetInput
            label="VIN (if vehicle)"
            name="vin"
            defaultValue={asset?.vin ?? ""}
          />
        </div>
        <AssetInput
          label="Current Location"
          name="currentLocation"
          defaultValue={asset?.currentLocation ?? ""}
          placeholder="Shop, Truck 7, Job site..."
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <AssetInput
            label="Purchase Date"
            name="purchaseDate"
            type="date"
            defaultValue={asset?.purchaseDate ?? ""}
          />
          <AssetInput
            label="Purchase Cost ($)"
            name="purchaseCost"
            type="number"
            min={0}
            step="0.01"
            defaultValue={asset?.purchaseCost}
          />
          <AssetInput
            label="Warranty Expiry"
            name="warrantyExpiry"
            type="date"
            defaultValue={asset?.warrantyExpiry ?? ""}
          />
        </div>
        <AssetTextarea
          label="Notes"
          name="notes"
          defaultValue={asset?.notes ?? ""}
        />
        <AssetFormActions
          status={status}
          submitLabel={asset ? "Save Changes" : "Create Asset"}
          onClose={onClose}
        />
      </form>
    </FormDialog>
  );
}
