import { MapPin, Pencil } from "lucide-react";
import {
  DataTable,
  EmptyState,
  SearchInput,
  SectionCard,
  type TableColumn,
} from "@/components/ui/WorkspaceTable";
import { Switch } from "@/components/ui/Switch";
import type {
  ServiceCustomerOption,
  ServiceEmployeeOption,
  ServiceLocationRecord,
} from "../service-locations.types";
import {
  locationAddress,
  locationCity,
  locationCustomerName,
  locationEmployeeAccess,
} from "../service-locations.utils";

export function ServiceLocationsTable({
  locations,
  customers,
  employees,
  search,
  onSearch,
  onEdit,
  onPortalChange,
}: {
  locations?: ServiceLocationRecord[];
  customers: readonly ServiceCustomerOption[];
  employees: readonly ServiceEmployeeOption[];
  search: string;
  onSearch: (search: string) => void;
  onEdit: (location: ServiceLocationRecord) => void;
  onPortalChange: (id: string, enabled: boolean) => void;
}) {
  const columns: TableColumn<ServiceLocationRecord>[] = [
    {
      key: "location",
      header: "Location",
      className: "min-w-60",
      render: (location) => (
        <div>
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="font-mono text-xs text-primary">
              {location.code}
            </span>
            <span className="font-medium">{location.name}</span>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {locationAddress(location) || "—"}
          </p>
        </div>
      ),
    },
    {
      key: "customer",
      header: "Customer",
      render: (location) => (
        <span className="text-muted-foreground">
          {locationCustomerName(location, customers)}
        </span>
      ),
    },
    {
      key: "city",
      header: "City",
      render: (location) => (
        <span className="text-muted-foreground">
          {locationCity(location) || "—"}
        </span>
      ),
    },
    {
      key: "employees",
      header: "Employee access",
      className: "min-w-36",
      render: (location) => (
        <span
          className={location.employeeIds.length ? "" : "text-muted-foreground"}
        >
          {locationEmployeeAccess(location, employees)}
        </span>
      ),
    },
    {
      key: "portal",
      header: "Customer portal",
      render: (location) => (
        <div className="flex justify-center">
          <Switch
            aria-label={`Customer portal access for ${location.name}`}
            checked={location.portalAccess}
            onCheckedChange={(enabled) => onPortalChange(location.id, enabled)}
          />
        </div>
      ),
    },
    {
      key: "active",
      header: "Active",
      render: (location) => (
        <span
          className={`inline-flex rounded border px-1.5 py-0.5 text-xs ${location.active ? "border-success/20 bg-success/5 text-success" : "border-border text-muted-foreground"}`}
        >
          {location.active ? "Active" : "Inactive"}
        </span>
      ),
    },
    {
      key: "edit",
      header: "",
      render: (location) => (
        <button
          type="button"
          aria-label={`Edit ${location.name}`}
          onClick={() => onEdit(location)}
          className="grid size-8 place-items-center rounded-md hover:bg-accent wt-focus-ring"
        >
          <Pencil className="size-4" aria-hidden="true" />
        </button>
      ),
    },
  ];
  return (
    <SectionCard>
      <div className="border-b border-border p-3">
        <div className="max-w-96">
          <SearchInput
            label="Search service locations"
            placeholder="Search code, location, customer, city..."
            value={search}
            onChange={onSearch}
            disabled={!locations}
          />
        </div>
      </div>
      <DataTable
        columns={columns}
        data={locations ?? []}
        onRowClick={locations ? onEdit : undefined}
        empty={
          <EmptyState
            icon={MapPin}
            title={
              !locations
                ? "Service location data is not connected yet."
                : search
                  ? "No matching locations"
                  : "No locations"
            }
            description={
              !locations
                ? "Customer service sites will appear here once their API is connected."
                : search
                  ? "Try a different search."
                  : "Add a service location to get started."
            }
          />
        }
      />
    </SectionCard>
  );
}
