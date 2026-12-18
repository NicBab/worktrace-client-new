import { formatDateLabel } from "@/lib/date";
import type { CompletedMaintenanceRecord } from "../maintenance.types";
import { formatMaintenanceCost } from "../maintenance.utils";
import {
  MaintenanceTable,
  maintenanceBaseColumns,
  type MaintenanceColumn,
} from "./MaintenanceTable";

const columns: MaintenanceColumn<CompletedMaintenanceRecord>[] = [
  ...maintenanceBaseColumns<CompletedMaintenanceRecord>(),
  {
    key: "completedDate",
    header: "Completed",
    className: "whitespace-nowrap",
    render: (row) => formatDateLabel(row.completedDate ?? ""),
    exportValue: (row) => row.completedDate ?? "",
  },
  {
    key: "completedByName",
    header: "By",
    render: (row) => row.completedByName || "—",
    exportValue: (row) => row.completedByName ?? "",
  },
  {
    key: "meterReading",
    header: "Meter",
    className: "tabular-nums",
    render: (row) => row.meterReading ?? "—",
    exportValue: (row) => row.meterReading ?? "",
  },
  {
    key: "cost",
    header: "Cost",
    className: "whitespace-nowrap tabular-nums",
    render: (row) => formatMaintenanceCost(row.cost),
    exportValue: (row) => row.cost ?? "",
  },
];

export function MaintenanceCompletedTable({
  records,
  onOpen,
}: {
  records?: readonly CompletedMaintenanceRecord[];
  onOpen: (record: CompletedMaintenanceRecord) => void;
}) {
  return (
    <MaintenanceTable
      title="Completed Maintenance Records"
      rows={records}
      columns={columns}
      filename="maintenance-completed-records.csv"
      emptyLabel="No maintenance records"
      emptyDetail="Completed maintenance will appear here."
      onOpen={onOpen}
    />
  );
}
