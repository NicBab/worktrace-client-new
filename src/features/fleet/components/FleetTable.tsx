import { useState } from "react";
import { Car, Download, Search, SlidersHorizontal } from "lucide-react";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import {
  compactField,
  DataTable,
  type TableColumn,
} from "@/components/ui/WorkspaceTable";
import { formatDateLabel } from "@/lib/date";
import { downloadCsv } from "@/lib/download-csv";
import type { FleetVehicle } from "../fleet.types";
import {
  fleetStatusLabels,
  fleetVehicleName,
  formatFleetMiles,
} from "../fleet.utils";
import { FleetStatusBadge } from "./FleetStatusBadge";

type FleetColumn = TableColumn<FleetVehicle> & {
  exportValue: (vehicle: FleetVehicle) => string | number;
};

const columns: FleetColumn[] = [
  {
    key: "unitNumber",
    header: "Unit #",
    render: (vehicle) => (
      <span className="whitespace-nowrap font-mono text-xs">
        {vehicle.unitNumber}
      </span>
    ),
    exportValue: (vehicle) => vehicle.unitNumber,
  },
  {
    key: "make",
    header: "Vehicle",
    render: (vehicle) => (
      <div className="min-w-40">
        <p className="font-medium">{fleetVehicleName(vehicle) || "—"}</p>
        {vehicle.year !== undefined && (
          <p className="text-xs text-muted-foreground">{vehicle.year}</p>
        )}
      </div>
    ),
    exportValue: (vehicle) =>
      [fleetVehicleName(vehicle), vehicle.year].filter(Boolean).join(" "),
  },
  {
    key: "licensePlate",
    header: "Plate",
    className: "whitespace-nowrap",
    render: (vehicle) => vehicle.licensePlate || "—",
    exportValue: (vehicle) => vehicle.licensePlate ?? "",
  },
  {
    key: "status",
    header: "Status",
    render: (vehicle) => <FleetStatusBadge status={vehicle.status} />,
    exportValue: (vehicle) => fleetStatusLabels[vehicle.status] ?? vehicle.status,
  },
  {
    key: "currentDriverName",
    header: "Driver",
    render: (vehicle) =>
      vehicle.currentDriverName || vehicle.currentCrewName || "—",
    exportValue: (vehicle) =>
      vehicle.currentDriverName || vehicle.currentCrewName || "",
  },
  {
    key: "mileage",
    header: "Mileage",
    className: "whitespace-nowrap tabular-nums",
    render: (vehicle) => formatFleetMiles(vehicle.mileage),
    exportValue: (vehicle) => vehicle.mileage ?? "",
  },
  {
    key: "maintenanceDueDate",
    header: "Maint Due",
    className: "whitespace-nowrap",
    render: (vehicle) => formatDateLabel(vehicle.maintenanceDueDate ?? ""),
    exportValue: (vehicle) => vehicle.maintenanceDueDate ?? "",
  },
];

export function FleetTable({
  vehicles,
  onEdit,
}: {
  vehicles?: readonly FleetVehicle[];
  onEdit?: (vehicle: FleetVehicle) => void;
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const query = search.trim().toLowerCase();
  const filtered = (vehicles ?? []).filter(
    (vehicle) =>
      (!status || vehicle.status === status) &&
      [
        vehicle.unitNumber,
        fleetVehicleName(vehicle),
        vehicle.vin,
        vehicle.licensePlate,
        vehicle.currentDriverName,
        vehicle.currentCrewName,
      ].some((value) => (value ?? "").toLowerCase().includes(query)),
  );
  const visibleColumns = columns.filter(
    (column) => !hiddenColumns.includes(column.key),
  );

  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">All Vehicles</h2>
        <div className="flex w-full flex-wrap gap-2 sm:w-auto">
          <div className="w-full sm:w-36">
            <SelectField
              aria-label="Vehicle status"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
              disabled={!vehicles}
              className="disabled:opacity-60"
            >
              <option value="">All Statuses</option>
              {Object.entries(fleetStatusLabels).map(([value, label]) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </SelectField>
          </div>
          <label className="relative w-full sm:w-48">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <input
              aria-label="Search vehicles"
              placeholder="Search..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              disabled={!vehicles}
              className={`${compactField} w-full pl-9 disabled:opacity-60`}
            />
          </label>
        </div>
      </header>
      <div className="flex flex-wrap justify-end gap-2 px-4 py-2">
        <details className="relative">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium hover:bg-accent wt-focus-ring">
            <SlidersHorizontal className="size-4" />
            Columns
          </summary>
          <div className="absolute right-0 top-full z-20 mt-1 min-w-40 space-y-1 rounded-lg border border-border bg-popover p-3 shadow-lg">
            {columns.map(({ key, header }) => (
              <label key={key} className="flex items-center gap-2 py-1 text-xs">
                <input
                  type="checkbox"
                  checked={!hiddenColumns.includes(key)}
                  disabled={key === "unitNumber"}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    setHiddenColumns((previous) =>
                      checked
                        ? previous.filter((column) => column !== key)
                        : [...previous, key],
                    );
                  }}
                  className="accent-primary"
                />
                {header}
              </label>
            ))}
          </div>
        </details>
        <button
          type="button"
          disabled={!filtered.length}
          onClick={() =>
            downloadCsv("fleet.csv", [
              visibleColumns.map((column) => column.header),
              ...filtered.map((vehicle) =>
                visibleColumns.map((column) => column.exportValue(vehicle)),
              ),
            ])
          }
          className={`${recordOutline} border-transparent px-3 py-2 text-xs`}
        >
          <Download className="size-4" />
          Export
        </button>
      </div>
      <DataTable
        columns={visibleColumns}
        data={filtered}
        onRowClick={onEdit}
        empty={
          <RecordEmpty
            icon={<Car className="size-5" />}
            message={
              vehicles ? "No vehicles found" : "Fleet data is not connected yet"
            }
            detail={
              vehicles
                ? query || status
                  ? "Try different filters."
                  : "Add your first vehicle to start tracking."
                : undefined
            }
          />
        }
      />
    </section>
  );
}
