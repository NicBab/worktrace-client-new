import { Wrench } from "lucide-react";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { DataTable, SectionCard, type TableColumn } from "@/components/ui/WorkspaceTable";
import { formatDateLabel } from "@/lib/date";
import type { AssetMaintenanceRecord, AssetMaintenanceSchedule } from "../assets.types";
import { assetLabel, formatAssetMoney } from "../assets.utils";

const scheduleColumns: TableColumn<AssetMaintenanceSchedule>[] = [
  {
    key: "taskName",
    header: "Task",
    render: (row) => <span className="font-medium">{row.taskName}</span>
  },
  {
    key: "taskType",
    header: "Type",
    render: (row) => row.taskType ? assetLabel(row.taskType) : "—"
  },
  {
    key: "nextDueDate",
    header: "Next Due",
    render: (row) => formatDateLabel(row.nextDueDate ?? "")
  },
  { key: "status", header: "Status", render: (row) => assetLabel(row.status) },
];

const recordColumns: TableColumn<AssetMaintenanceRecord>[] = [
  {
    key: "taskName",
    header: "Task",
    render: (row) => <span className="font-medium">{row.taskName}</span>
  },
  {
    key: "completedDate",
    header: "Completed",
    render: (row) => formatDateLabel(row.completedDate ?? "")
  },
  { key: "completedByName", header: "By", render: (row) => row.completedByName || "—" },
  { key: "meterReading", header: "Meter", render: (row) => row.meterReading ?? "—" },
  { key: "cost", header: "Cost", render: (row) => formatAssetMoney(row.cost) },
];

export function AssetMaintenance({
  schedules,
  records,
}: {
  schedules?: readonly AssetMaintenanceSchedule[];
  records?: readonly AssetMaintenanceRecord[];
}) {
  return (
    <div className="space-y-4">
      <SectionCard title="Maintenance Schedules">
        {schedules?.length ? (
          <DataTable columns={scheduleColumns} data={[...schedules]} empty={null} />
        ) : (
          <RecordEmpty
            icon={<Wrench className="size-5" />}
            message={schedules ? "No maintenance schedules" : "Maintenance schedules are not available"}
            detail={schedules ? "Set up recurring maintenance tasks for this asset." : undefined}
          />
        )}
      </SectionCard>
      <SectionCard title="Maintenance Records">
        {records?.length ? (
          <DataTable columns={recordColumns} data={[...records]} empty={null} />
        ) : (
          <RecordEmpty
            icon={<Wrench className="size-5" />}
            message={records ? "No maintenance records" : "Maintenance records are not available"}
          />
        )}
      </SectionCard>
    </div>
  );
}
