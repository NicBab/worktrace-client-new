import { useState } from "react";
import { Search } from "lucide-react";
import { SelectField } from "@/components/ui/SelectField";
import { compactField } from "@/components/ui/WorkspaceTable";
import { formatDateLabel } from "@/lib/date";
import type { MaintenanceSchedule } from "../maintenance.types";
import {
  maintenanceInterval,
  maintenanceStatusLabels,
} from "../maintenance.utils";
import { MaintenanceStatusBadge } from "./MaintenanceStatusBadge";
import {
  MaintenanceTable,
  maintenanceBaseColumns,
  type MaintenanceColumn,
} from "./MaintenanceTable";

const columns: MaintenanceColumn<MaintenanceSchedule>[] = [
  ...maintenanceBaseColumns<MaintenanceSchedule>(),
  {
    key: "interval",
    header: "Interval",
    className: "whitespace-nowrap",
    render: maintenanceInterval,
    exportValue: maintenanceInterval,
  },
  {
    key: "nextDueDate",
    header: "Next Due",
    className: "whitespace-nowrap",
    render: (row) => formatDateLabel(row.nextDueDate ?? ""),
    exportValue: (row) => row.nextDueDate ?? "",
  },
  {
    key: "status",
    header: "Status",
    render: (row) => <MaintenanceStatusBadge status={row.status} />,
    exportValue: (row) => maintenanceStatusLabels[row.status],
  },
  {
    key: "assignedTechnicianName",
    header: "Tech",
    render: (row) => row.assignedTechnicianName || "—",
    exportValue: (row) => row.assignedTechnicianName ?? "",
  },
];

export function MaintenanceScheduleTable({
  schedules,
  onOpen,
}: {
  schedules?: readonly MaintenanceSchedule[];
  onOpen: (schedule: MaintenanceSchedule) => void;
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const query = search.trim().toLowerCase();
  const filtered = schedules?.filter(
    (schedule) =>
      (!status || schedule.status === status) &&
      [schedule.assetName, schedule.assetNumber, schedule.taskName].some(
        (value) => value.toLowerCase().includes(query),
      ),
  );

  return (
    <MaintenanceTable
      title="Maintenance Schedules"
      rows={filtered}
      columns={columns}
      filename="maintenance-schedules.csv"
      emptyLabel="No maintenance schedules"
      emptyDetail={
        status || query
          ? "Try different filters."
          : "Schedules are created per-asset from the asset detail page."
      }
      onOpen={onOpen}
      controls={
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <div className="w-full sm:w-36">
            <SelectField
              aria-label="Maintenance status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              disabled={!schedules}
              className="disabled:opacity-60"
            >
              <option value="">All Statuses</option>
              {Object.entries(maintenanceStatusLabels).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </SelectField>
          </div>
          <label className="relative w-full sm:w-48">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              aria-label="Search maintenance schedules"
              placeholder="Search..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              disabled={!schedules}
              className={`${compactField} w-full pl-9 disabled:opacity-60`}
            />
          </label>
        </div>
      }
    />
  );
}
