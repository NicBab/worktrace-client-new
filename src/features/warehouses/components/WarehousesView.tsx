"use client";

import { useState } from "react";
import { Plus, Warehouse } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import type { Warehouse as WarehouseRecord } from "../warehouses.types";
import { WarehouseFormDialog } from "./WarehouseFormDialog";
import { WarehouseMetrics } from "./WarehouseMetrics";
import { WarehouseTable } from "./WarehouseTable";

export function WarehousesView({
  warehouses,
  preview = false,
}: {
  warehouses?: readonly WarehouseRecord[];
  preview?: boolean;
}) {
  const [creating, setCreating] = useState(false);

  return (
    <section className="space-y-6">
      <PageHeader
        title="Warehouses"
        description="Manage warehouse locations, bin locations, and stock storage."
        breadcrumbs={[]}
        icon={<Warehouse className="size-4" />}
        actions={
          <Button
            className="gap-2 text-sm"
            disabled={!preview}
            title={preview ? undefined : "Warehouse API is not connected yet"}
            onClick={() => setCreating(true)}
          >
            <Plus className="size-4" />
            New Warehouse
          </Button>
        }
      />
      {preview && (
        <p className="text-xs text-muted-foreground" role="status">
          Development preview · sample records only. Changes are not saved.
        </p>
      )}
      <WarehouseMetrics warehouses={warehouses} />
      <WarehouseTable warehouses={warehouses} />
      {preview && creating && (
        <WarehouseFormDialog onClose={() => setCreating(false)} />
      )}
    </section>
  );
}
