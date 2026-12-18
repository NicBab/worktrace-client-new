export type MaintenanceStatus =
  | "scheduled"
  | "due_soon"
  | "overdue"
  | "completed"
  | "cancelled";

interface MaintenanceEntry {
  id: string;
  assetId?: string;
  assetNumber: string;
  assetName: string;
  taskName: string;
  taskType?: string;
  createdDate?: string;
  isSample?: boolean;
}

export interface MaintenanceSchedule extends MaintenanceEntry {
  intervalType?: "miles" | "hours" | "days" | "months" | "calendar";
  intervalValue?: number;
  lastPerformedDate?: string;
  lastPerformedValue?: number;
  nextDueDate?: string;
  nextDueValue?: number;
  assignedTechnicianName?: string;
  status: MaintenanceStatus;
}

export interface CompletedMaintenanceRecord extends MaintenanceEntry {
  completedDate?: string;
  completedByName?: string;
  technicianName?: string;
  meterReading?: number;
  cost?: number;
  notes?: string;
}

export type MaintenanceSelection =
  | { kind: "schedule"; entry: MaintenanceSchedule }
  | { kind: "record"; entry: CompletedMaintenanceRecord };
