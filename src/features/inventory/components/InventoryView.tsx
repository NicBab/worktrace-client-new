"use client";

import { Package, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import type { InventoryItem } from "../inventory.types";
import { InventoryMetrics } from "./InventoryMetrics";
import { InventoryItemTable } from "./InventoryItemTable";

export function InventoryView({
  items,
  preview = false,
}: {
  items?: readonly InventoryItem[];
  preview?: boolean;
}) {
  return (
    <section className="space-y-6">
      <PageHeader
        title="Inventory"
        description="Item master with transaction-based quantity tracking across warehouses."
        breadcrumbs={[]}
        icon={<Package className="size-4" />}
        actions={
          <Button
            className="gap-2 text-sm"
            disabled
            title="New item form is not connected yet"
          >
            <Plus className="size-4" />
            New Item
          </Button>
        }
      />
      {preview && (
        <p className="text-xs text-muted-foreground" role="status">
          Development preview · sample records only. Changes are not saved.
        </p>
      )}
      <InventoryMetrics items={items} />
      <InventoryItemTable items={items} />
    </section>
  );
}
