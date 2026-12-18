"use client";

import { useState } from "react";
import { Building2, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import type { Vendor } from "../vendors.types";
import { VendorFormDialog } from "./VendorFormDialog";
import { VendorMetrics } from "./VendorMetrics";
import { VendorTable } from "./VendorTable";

export function VendorsView({
  vendors,
  preview = false,
}: {
  vendors?: readonly Vendor[];
  preview?: boolean;
}) {
  const [dialog, setDialog] = useState<"new" | Vendor | null>(null);

  return (
    <section className="space-y-6">
      <PageHeader
        title="Vendors"
        description="Manage vendor records, contacts, and preferred supplier relationships."
        breadcrumbs={[]}
        icon={<Building2 className="size-4" />}
        actions={
          <Button
            className="gap-2 text-sm"
            disabled={!preview}
            title={preview ? undefined : "Vendor API is not connected yet"}
            onClick={() => setDialog("new")}
          >
            <Plus className="size-4" />
            New Vendor
          </Button>
        }
      />
      {preview && (
        <p className="text-xs text-muted-foreground" role="status">
          Development preview · sample records only. Changes are not saved.
        </p>
      )}
      <VendorMetrics vendors={vendors} />
      <VendorTable
        vendors={vendors}
        onEdit={preview ? (vendor) => setDialog(vendor) : undefined}
      />
      {preview && dialog !== null && (
        <VendorFormDialog
          vendor={dialog === "new" ? undefined : dialog}
          onClose={() => setDialog(null)}
        />
      )}
    </section>
  );
}
