export type FleetStatus =
  | "available"
  | "assigned"
  | "in_use"
  | "maintenance"
  | "out_of_service"
  | "retired";

// The approved reference includes legacy values outside the current options.
export type FleetRecordStatus = FleetStatus | "active" | "in_shop";

export type FleetFuelType =
  | "gasoline"
  | "diesel"
  | "electric"
  | "hybrid"
  | "propane"
  | "cng";

export interface FleetVehicle {
  id: string;
  unitNumber: string;
  make?: string;
  model?: string;
  year?: number;
  fuelType?: FleetFuelType;
  status: FleetRecordStatus;
  vin?: string;
  licensePlate?: string;
  currentDriverName?: string;
  currentCrewName?: string;
  mileage?: number;
  engineHours?: number;
  inspectionDueDate?: string;
  maintenanceDueDate?: string;
  registrationExpiry?: string;
  insuranceProvider?: string;
  insuranceExpiry?: string;
  notes?: string;
}
