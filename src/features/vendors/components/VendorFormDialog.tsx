"use client";

import { useId, useState, type InputHTMLAttributes } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { Switch } from "@/components/ui/Switch";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { Vendor } from "../vendors.types";

const inputClassName = `${compactField} w-full min-w-0 placeholder:text-muted-foreground`;

function VendorInput({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="block text-sm font-medium">{label}</span>
      <input {...props} className={inputClassName} />
    </label>
  );
}

export function VendorFormDialog({
  vendor,
  onClose,
}: {
  vendor?: Vendor;
  onClose: () => void;
}) {
  const activeId = useId();
  const [isActive, setIsActive] = useState(vendor?.isActive ?? true);
  const [status, setStatus] = useState<{
    message: string;
    error: boolean;
  } | null>(null);

  return (
    <FormDialog
      title={vendor ? "Edit Vendor" : "New Vendor"}
      className="max-w-lg"
      onClose={onClose}
    >
      <form
        className="mt-5 space-y-4"
        onChange={() => setStatus(null)}
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          if (!String(form.get("name") ?? "").trim()) {
            setStatus({ message: "Enter a vendor name.", error: true });
            return;
          }

          setStatus({
            message: vendor
              ? "Development preview — no vendor changes have been saved."
              : "Development preview — no vendor has been created.",
            error: false,
          });
        }}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <VendorInput
            label="Vendor Code"
            name="vendorCode"
            defaultValue={vendor?.vendorCode ?? ""}
            placeholder="Auto-generated"
          />
          <VendorInput
            label="Name *"
            name="name"
            defaultValue={vendor?.name ?? ""}
            required
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <VendorInput
            label="Primary Contact"
            name="primaryContactName"
            defaultValue={vendor?.primaryContactName ?? ""}
          />
          <VendorInput
            label="Sales Rep"
            name="salesRepName"
            defaultValue={vendor?.salesRepName ?? ""}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <VendorInput
            label="Phone"
            name="phone"
            type="tel"
            defaultValue={vendor?.phone ?? ""}
          />
          <VendorInput
            label="Email"
            name="email"
            type="email"
            defaultValue={vendor?.email ?? ""}
          />
          <VendorInput
            label="Website"
            name="website"
            defaultValue={vendor?.website ?? ""}
          />
        </div>
        <VendorInput
          label="Address"
          name="address"
          defaultValue={vendor?.address ?? ""}
        />
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-4">
          <div className="min-w-0 sm:col-span-2">
            <VendorInput
              label="City"
              name="city"
              defaultValue={vendor?.city ?? ""}
            />
          </div>
          <VendorInput
            label="State"
            name="state"
            defaultValue={vendor?.state ?? ""}
          />
          <VendorInput
            label="Zip"
            name="zip"
            defaultValue={vendor?.zip ?? ""}
          />
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <VendorInput
            label="Lead Time (days)"
            name="leadTimeDays"
            type="number"
            min="0"
            step="1"
            defaultValue={vendor?.leadTimeDays ?? 0}
          />
          <VendorInput
            label="Payment Terms"
            name="paymentTerms"
            defaultValue={vendor?.paymentTerms ?? ""}
            placeholder="Net 30"
          />
          <VendorInput
            label="Rating (0-5)"
            name="rating"
            type="number"
            min="0"
            max="5"
            step="0.1"
            defaultValue={vendor?.rating ?? 0}
          />
        </div>
        <VendorInput
          label="Preferred Categories"
          name="preferredCategories"
          defaultValue={vendor?.preferredCategories ?? ""}
          placeholder="Electrical, Mechanical"
        />
        <div className="flex items-center gap-2">
          <Switch
            id={activeId}
            checked={isActive}
            onCheckedChange={(checked) => {
              setIsActive(checked);
              setStatus(null);
            }}
          />
          <label
            htmlFor={activeId}
            className="cursor-pointer text-sm font-medium"
          >
            Active
          </label>
          <input type="hidden" name="isActive" value={String(isActive)} />
        </div>
        <label className="block space-y-2">
          <span className="block text-sm font-medium">Notes</span>
          <textarea
            name="notes"
            rows={2}
            defaultValue={vendor?.notes ?? ""}
            className="min-h-16 w-full resize-y rounded-md border border-input bg-background px-3 py-2 text-sm wt-focus-ring"
          />
        </label>
        {status && (
          <p
            role={status.error ? "alert" : "status"}
            className={`text-xs ${status.error ? "text-destructive" : "text-muted-foreground"}`}
          >
            {status.message}
          </p>
        )}
        <div className="flex flex-wrap justify-end gap-2">
          <button type="button" className={recordOutline} onClick={onClose}>
            Cancel
          </button>
          <Button type="submit" className="text-sm">
            {vendor ? "Save Changes" : "Create Vendor"}
          </Button>
        </div>
      </form>
    </FormDialog>
  );
}
