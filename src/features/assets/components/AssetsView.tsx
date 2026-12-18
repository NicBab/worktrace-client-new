"use client";

import { useState } from "react";
import { Plus, Truck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import type { Asset } from "../assets.types";
import { AssetFormDialog } from "./AssetFormDialog";
import { AssetMetrics } from "./AssetMetrics";
import { AssetTable } from "./AssetTable";

export function AssetsView({
  assets,
  preview = false,
  previewBookValue,
}: {
  assets?: readonly Asset[];
  preview?: boolean;
  previewBookValue?: number;
}) {
  const [newAssetNumber, setNewAssetNumber] = useState<string | null>(null);
  const canPreviewForms = preview && Boolean(assets);

  return (
    <section className="space-y-6">
      <PageHeader
        title="Assets"
        description="Track equipment, vehicles, tools, and test instruments with assignment history."
        breadcrumbs={[]}
        icon={<Truck className="size-4" />}
        actions={
          <Button
            className="gap-2 text-sm"
            disabled={!canPreviewForms}
            title={canPreviewForms ? undefined : "Assets API is not connected yet"}
            onClick={() => {
              if (canPreviewForms) {
                setNewAssetNumber(
                  `AST-${Date.now().toString(36).toUpperCase().slice(-6)}`,
                );
              }
            }}
          >
            <Plus className="size-4" />
            New Asset
          </Button>
        }
      />
      {preview && (
        <p className="text-xs text-muted-foreground" role="status">
          Development preview · sample records and reference book value only.
          Changes are not saved.
        </p>
      )}
      <AssetMetrics assets={assets} previewBookValue={previewBookValue} />
      <AssetTable assets={assets} />
      {canPreviewForms && newAssetNumber && (
        <AssetFormDialog
          assetNumber={newAssetNumber}
          onClose={() => setNewAssetNumber(null)}
        />
      )}
    </section>
  );
}
