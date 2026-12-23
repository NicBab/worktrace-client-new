export interface ServiceCustomerOption {
  id: string;
  name: string;
}
export interface ServiceEmployeeOption {
  id: string;
  name: string;
  role: string;
}
export interface ServiceLocationDraft {
  customerId: string;
  code: string;
  name: string;
  addressLine1: string;
  city: string;
  state: string;
  postal: string;
  country: string;
  accessInstructions: string;
  safetyRequirements: string;
  operatingHours: string;
  emergencyContact: string;
  employeeIds: readonly string[];
  active: boolean;
  portalAccess: boolean;
}
export interface ServiceLocationRecord extends ServiceLocationDraft {
  id: string;
}
export interface ServiceLocationsPreview {
  locations: readonly ServiceLocationRecord[];
  customers: readonly ServiceCustomerOption[];
  employees: readonly ServiceEmployeeOption[];
}
