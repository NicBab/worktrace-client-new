import type {
  FleetFuelType,
  FleetRecordStatus,
  FleetStatus,
  FleetVehicle,
} from "./fleet.types";

export const fleetStatusLabels: Record<FleetRecordStatus, string> = {
  available: "Available",
  assigned: "Assigned",
  in_use: "In Use",
  maintenance: "Maintenance",
  out_of_service: "Out of Service",
  retired: "Retired",
  active: "active",
  in_shop: "in_shop",
};

export const fleetStatuses: readonly FleetStatus[] = [
  "available",
  "assigned",
  "in_use",
  "maintenance",
  "out_of_service",
  "retired",
];

export const fleetFuelLabels: Record<FleetFuelType, string> = {
  gasoline: "Gasoline",
  diesel: "Diesel",
  electric: "Electric",
  hybrid: "Hybrid",
  propane: "Propane",
  cng: "CNG",
};

const mileageFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});
const compactMileageFormatter = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export function formatFleetMiles(value?: number, compact = false): string {
  if (value === undefined || !Number.isFinite(value)) return "—";
  return (compact ? compactMileageFormatter : mileageFormatter).format(value);
}

export function fleetVehicleName(vehicle: FleetVehicle): string {
  return [vehicle.make, vehicle.model].filter(Boolean).join(" ");
}

export function isFleetCalendarDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return (
    Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value
  );
}
