export type AssetCategory =
  | "vehicle"
  | "trailer"
  | "heavy_equipment"
  | "equipment"
  | "tool"
  | "electronics"
  | "test_equipment"
  | "facility"
  | "rental"
  | "customer_asset";

export type AssetStatus =
  | "available"
  | "assigned"
  | "in_use"
  | "maintenance"
  | "calibration"
  | "out_of_service"
  | "lost"
  | "retired"
  | "disposed"
  | "rental";

export interface Asset {
  id: string;
  assetNumber: string;
  assetTag?: string;
  name: string;
  description?: string;
  category: AssetCategory;
  subcategory?: string;
  manufacturer?: string;
  model?: string;
  year?: number;
  serialNumber?: string;
  vin?: string;
  status: AssetStatus;
  currentLocation?: string;
  assignedMemberName?: string;
  assignedCrewName?: string;
  assignedWorkOrderNumber?: string;
  assignedProjectName?: string;
  assignedWarehouseName?: string;
  assignedVehicleName?: string;
  purchaseDate?: string;
  purchaseCost?: number;
  currentValue?: number;
  warrantyExpiry?: string;
  notes?: string;
}

export type AssetAssignmentType =
  | "employee"
  | "crew"
  | "work_order"
  | "project"
  | "warehouse"
  | "vehicle";

export interface AssetAssignment {
  id: string;
  assignmentType: AssetAssignmentType;
  assignedToName?: string;
  assignedByName?: string;
  startedAt?: string;
  endedAt?: string;
  endReason?: "returned" | "reassigned" | "lost" | "damaged" | "maintenance" | "retired";
}

export interface AssetMaintenanceSchedule {
  id: string;
  taskName: string;
  taskType?: string;
  nextDueDate?: string;
  status: "scheduled" | "due_soon" | "overdue" | "completed" | "cancelled";
}

export interface AssetMaintenanceRecord {
  id: string;
  taskName: string;
  completedDate?: string;
  completedByName?: string;
  meterReading?: number;
  cost?: number;
}

export interface AssetCalibrationRecord {
  id: string;
  certificateNumber?: string;
  performedBy?: string;
  performedDate?: string;
  expirationDate?: string;
  tolerance?: string;
  result: "pass" | "fail" | "conditional";
  status: "current" | "expiring_soon" | "expired";
  notes?: string;
}

export interface AssetDetailData {
  asset: Asset;
  assignments?: readonly AssetAssignment[];
  maintenanceSchedules?: readonly AssetMaintenanceSchedule[];
  maintenanceRecords?: readonly AssetMaintenanceRecord[];
  calibrationRecords?: readonly AssetCalibrationRecord[];
}
