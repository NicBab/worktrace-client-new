import type {
  MaintenanceSchedule,
  MaintenanceStatus,
} from "./maintenance.types";

export const maintenanceStatusLabels: Record<MaintenanceStatus, string> = {
  scheduled: "Scheduled",
  due_soon: "Due Soon",
  overdue: "Overdue",
  completed: "Completed",
  cancelled: "Cancelled",
};

export function maintenanceTaskLabel(value?: string): string {
  return value
    ? value
        .replace(/_/g, " ")
        .replace(/\b\w/g, (letter) => letter.toUpperCase())
    : "—";
}

export function maintenanceInterval(schedule: MaintenanceSchedule): string {
  return schedule.intervalValue !== undefined && schedule.intervalType
    ? `${schedule.intervalValue} ${schedule.intervalType}`
    : "—";
}

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatMaintenanceCost(value?: number): string {
  return value === undefined ? "—" : currency.format(value);
}
