"use client";

import { useState } from "react";
import { Package, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import type { InventoryFormOptions, InventoryItem } from "../inventory.types";
import { InventoryMetrics } from "./InventoryMetrics";
import { InventoryItemTable } from "./InventoryItemTable";
import { InventoryItemFormDialog } from "./InventoryItemFormDialog";

export function InventoryView({
  items,
  formOptions,
  preview = false,
}: {
  items?: readonly InventoryItem[];
  formOptions?: InventoryFormOptions;
  preview?: boolean;
}) {
  const [newItemNumber, setNewItemNumber] = useState<string | null>(null);
  const canPreviewForms = preview && Boolean(formOptions);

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
            disabled={!canPreviewForms}
            title={
              canPreviewForms ? undefined : "Inventory API is not connected yet"
            }
            onClick={() => {
              if (canPreviewForms) {
                // Preview identifier only; real numbering remains server-owned.
                setNewItemNumber(
                  `ITEM-${Date.now().toString(36).toUpperCase().slice(-6)}`,
                );
              }
            }}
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
      {canPreviewForms && formOptions && newItemNumber !== null && (
        <InventoryItemFormDialog
          itemNumber={newItemNumber}
          options={formOptions}
          onClose={() => setNewItemNumber(null)}
        />
      )}
    </section>
  );
}
