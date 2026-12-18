"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Download, Pencil, Warehouse } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { downloadCsv } from "@/lib/download-csv";
import type { WarehouseDetailRecord } from "../warehouses.types";
import { WarehouseBinsDialog } from "./WarehouseBinsDialog";
import { WarehouseFormDialog } from "./WarehouseFormDialog";
import {
  getWarehouseInformation,
  WarehouseInformation,
} from "./WarehouseInformation";
import { WarehouseStorage } from "./WarehouseStorage";

export function WarehouseDetail({
  detail,
  preview = false,
}: {
  detail?: WarehouseDetailRecord;
  preview?: boolean;
}) {
  const router = useRouter();
  const [dialog, setDialog] = useState<"edit" | "bins" | null>(null);

  if (!detail) {
    return (
      <section className="space-y-6">
        <PageHeader
          title="Warehouses"
          description="Warehouse details"
          breadcrumbs={["Warehouses"]}
          icon={<Warehouse className="size-4" />}
          onBack={() => router.push("/warehouses")}
        />
        <div className="wt-surface">
          <RecordEmpty
            icon={<Warehouse className="size-5" />}
            message={
              preview
                ? "Warehouse not found"
                : "Warehouse data is not connected yet"
            }
          />
        </div>
      </section>
    );
  }

  const { warehouse, bins, stockedItems } = detail;

  return (
    <section className="space-y-6">
      <PageHeader
        title={warehouse.name}
        description={`Code: ${warehouse.code}`}
        breadcrumbs={["Warehouses", warehouse.code]}
        icon={<Warehouse className="size-4" />}
        onBack={() => router.push("/warehouses")}
        actions={
          <>
            <button
              type="button"
              className={recordOutline}
              onClick={() =>
                downloadCsv(`${warehouse.code}.csv`, [
                  ["Field", "Value"],
                  ...getWarehouseInformation(warehouse),
                ])
              }
            >
              <Download className="size-4" />
              Export
            </button>
            <button
              type="button"
              className={recordOutline}
              disabled={!preview}
              title={preview ? undefined : "Warehouse API is not connected yet"}
              onClick={() => setDialog("edit")}
            >
              <Pencil className="size-4" />
              Edit
            </button>
          </>
        }
      />
      {preview && (
        <p className="text-xs text-muted-foreground" role="status">
          Development preview · sample record only. Changes are not saved.
        </p>
      )}
      <WarehouseInformation warehouse={warehouse} />
      <WarehouseStorage
        bins={bins}
        stockedItems={stockedItems}
        canManage={preview}
        onManageBins={() => setDialog("bins")}
      />
      {preview && dialog === "edit" && (
        <WarehouseFormDialog
          warehouse={warehouse}
          onClose={() => setDialog(null)}
        />
      )}
      {preview && dialog === "bins" && (
        <WarehouseBinsDialog
          warehouse={warehouse}
          bins={bins}
          onClose={() => setDialog(null)}
        />
      )}
    </section>
  );
}
