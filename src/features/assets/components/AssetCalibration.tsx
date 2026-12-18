"use client";

import { Gauge } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { DataTable, type TableColumn } from "@/components/ui/WorkspaceTable";
import { formatDateLabel } from "@/lib/date";
import type { AssetCalibrationRecord } from "../assets.types";
import { assetLabel } from "../assets.utils";

const columns: TableColumn<AssetCalibrationRecord>[] = [
  {
    key: "certificateNumber",
    header: "Certificate",
    render: (row) => (
      <span className="font-mono text-xs">{row.certificateNumber || "—"}</span>
    ),
  },
  {
    key: "performedBy",
    header: "Performed By",
    render: (row) => row.performedBy || "—",
  },
  {
    key: "performedDate",
    header: "Date",
    render: (row) => formatDateLabel(row.performedDate ?? ""),
  },
  {
    key: "expirationDate",
    header: "Expires",
    render: (row) => formatDateLabel(row.expirationDate ?? ""),
  },
  {
    key: "result",
    header: "Result",
    render: (row) => (
      <span
        className={
          row.result === "pass"
            ? "text-emerald-400 [.theme-light_&]:text-emerald-700"
            : row.result === "fail"
              ? "text-destructive"
              : "text-amber-400 [.theme-light_&]:text-amber-700"
        }
      >
        {assetLabel(row.result)}
      </span>
    ),
  },
  { key: "status", header: "Status", render: (row) => assetLabel(row.status) },
];

export function AssetCalibration({
  records,
  canRecord = false,
  onRecord,
}: {
  records?: readonly AssetCalibrationRecord[];
  canRecord?: boolean;
  onRecord?: () => void;
}) {
  return (
    <section className="wt-surface overflow-hidden">
      <header className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">Calibration Records</h2>
        <p className="mt-1 text-xs text-muted-foreground">
          Expired calibration warns dispatch before assignment.
        </p>
      </header>
      {records?.length ? (
        <DataTable columns={columns} data={[...records]} empty={null} />
      ) : (
        <>
          <RecordEmpty
            icon={<Gauge className="size-5" />}
            message={
              records ? "No calibration records" : "Calibration records are not available"
            }
            detail={
              records
                ? "Record calibration for test equipment and instruments."
                : undefined
            }
          />
          {records && (
            <div className="-mt-8 flex justify-center pb-12">
              <Button
                className="gap-2 text-sm"
                disabled={!canRecord || !onRecord}
                title={canRecord ? undefined : "Assets API is not connected yet"}
                onClick={canRecord ? onRecord : undefined}
              >
                <Gauge className="size-4" />
                Record Calibration
              </Button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
