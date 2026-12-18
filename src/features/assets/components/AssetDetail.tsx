"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Download,
  FileText,
  Gauge,
  History,
  Pencil,
  Truck,
  UserCheck,
  UserPlus,
  Wrench,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { downloadCsv } from "@/lib/download-csv";
import type { AssetDetailData } from "../assets.types";
import { assetLabel, getAssetAssignee } from "../assets.utils";
import { AssetAssignmentDialog } from "./AssetAssignmentDialog";
import { AssetAssignmentHistory } from "./AssetAssignmentHistory";
import { AssetCalibration } from "./AssetCalibration";
import { AssetCalibrationDialog } from "./AssetCalibrationDialog";
import { AssetFormDialog } from "./AssetFormDialog";
import { AssetInformation, getAssetInformation } from "./AssetInformation";
import { AssetMaintenance } from "./AssetMaintenance";
import { AssetStatusBadge } from "./AssetStatusBadge";

const tabs = [
  { key: "details", label: "Details", icon: FileText },
  { key: "assignments", label: "Assignment History", icon: History },
  { key: "maintenance", label: "Maintenance", icon: Wrench },
  { key: "calibration", label: "Calibration", icon: Gauge },
] as const;

type AssetTab = (typeof tabs)[number]["key"];

export function AssetDetail({
  detail,
  preview = false,
}: {
  detail?: AssetDetailData;
  preview?: boolean;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<AssetTab>("details");
  const [dialog, setDialog] = useState<
    "edit" | "assign" | "return" | "calibration" | null
  >(null);

  if (!detail) {
    return (
      <section className="space-y-6">
        <PageHeader
          title="Assets"
          description="Asset details"
          breadcrumbs={["Assets"]}
          icon={<Truck className="size-4" />}
          onBack={() => router.push("/assets")}
        />
        <div className="wt-surface">
          <RecordEmpty
            icon={<Truck className="size-5" />}
            message={
              preview ? "Asset not found" : "Assets data is not connected yet"
            }
          />
        </div>
      </section>
    );
  }

  const {
    asset,
    assignments,
    maintenanceSchedules,
    maintenanceRecords,
    calibrationRecords,
  } = detail;
  const isAssigned = asset.status === "assigned" || asset.status === "in_use";

  return (
    <section className="space-y-6">
      <PageHeader
        title={asset.name}
        description={[
          asset.assetNumber,
          [asset.manufacturer, asset.model].filter(Boolean).join(" "),
        ]
          .filter(Boolean)
          .join(" · ")}
        breadcrumbs={["Assets", asset.assetNumber]}
        icon={<Truck className="size-4" />}
        onBack={() => router.push("/assets")}
        actions={
          <>
            <button
              type="button"
              className={recordOutline}
              onClick={() =>
                downloadCsv(`${asset.assetNumber}.csv`, [
                  ["Field", "Value"],
                  ["Name", asset.name],
                  ...getAssetInformation(asset),
                  ["Status", assetLabel(asset.status)],
                  ["Assigned To", getAssetAssignee(asset) ?? ""],
                  ["Description", asset.description ?? ""],
                  ["Notes", asset.notes ?? ""],
                ])
              }
            >
              <Download className="size-4" />
              Export
            </button>
            <AssetStatusBadge status={asset.status} />
            <button
              type="button"
              className={recordOutline}
              disabled={!preview}
              title={preview ? undefined : "Assets API is not connected yet"}
              onClick={() => {
                if (preview) setDialog("edit");
              }}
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
      <div className="flex flex-wrap gap-2">
        <Button
          className="gap-2 text-sm"
          disabled={!preview}
          title={preview ? undefined : "Assets API is not connected yet"}
          onClick={() => {
            if (preview) setDialog(isAssigned ? "return" : "assign");
          }}
        >
          {isAssigned ? (
            <UserCheck className="size-4" />
          ) : (
            <UserPlus className="size-4" />
          )}
          {isAssigned ? "Return / Check In" : "Assign / Check Out"}
        </Button>
        <button
          type="button"
          className={recordOutline}
          disabled={!preview}
          title={preview ? undefined : "Assets API is not connected yet"}
          onClick={() => {
            if (preview) setDialog("calibration");
          }}
        >
          <Gauge className="size-4" />
          Record Calibration
        </button>
      </div>
      <div className="space-y-3">
        <SectionTabs
          tabs={tabs}
          value={tab}
          onChange={setTab}
          label="Asset views"
        />
        {tab === "details" && <AssetInformation asset={asset} />}
        {tab === "assignments" && (
          <AssetAssignmentHistory assignments={assignments} />
        )}
        {tab === "maintenance" && (
          <AssetMaintenance
            schedules={maintenanceSchedules}
            records={maintenanceRecords}
          />
        )}
        {tab === "calibration" && (
          <AssetCalibration
            records={calibrationRecords}
            canRecord={preview}
            onRecord={() => {
              if (preview) setDialog("calibration");
            }}
          />
        )}
      </div>
      {preview && dialog === "edit" && (
        <AssetFormDialog asset={asset} onClose={() => setDialog(null)} />
      )}
      {preview && (dialog === "assign" || dialog === "return") && (
        <AssetAssignmentDialog
          asset={asset}
          mode={dialog}
          onClose={() => setDialog(null)}
        />
      )}
      {preview && dialog === "calibration" && (
        <AssetCalibrationDialog onClose={() => setDialog(null)} />
      )}
    </section>
  );
}
