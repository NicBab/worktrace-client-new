import type {
  ServiceLocationRecord,
  ServiceLocationsPreview,
} from "@/features/service-locations/service-locations.types";

const customers = [
  { id: "preview-vistra", name: "Vistra Energy" },
  { id: "preview-baylor", name: "Baylor Medical Center" },
  { id: "preview-plano", name: "City of Plano" },
  { id: "preview-trinity", name: "Trinity Industries" },
  { id: "preview-highland", name: "Highland Park ISD" },
];
const employees = [
  { id: "preview-daniel", name: "Daniel Reyes", role: "Owner" },
  { id: "preview-sarah", name: "Sarah Chen", role: "Administrator" },
  { id: "preview-marcus", name: "Marcus Bennett", role: "Dispatcher" },
  { id: "preview-priya", name: "Priya Nair", role: "Project Manager" },
  { id: "preview-tomas", name: "Tomás García", role: "Field Supervisor" },
  { id: "preview-lena", name: "Lena Ortiz", role: "Foreman" },
];
const defaults = {
  state: "TX",
  city: "Dallas",
  country: "US",
  postal: "",
  accessInstructions: "",
  safetyRequirements: "",
  operatingHours: "",
  emergencyContact: "",
  employeeIds: [],
  active: true,
  portalAccess: true,
};
const locations: ServiceLocationRecord[] = [
  {
    ...defaults,
    id: "preview-location-vis1",
    customerId: "preview-vistra",
    code: "VIS-1",
    name: "Mockingbird Substation",
    addressLine1: "1900 W Mockingbird Ln",
    postal: "75235",
    safetyRequirements:
      "NESC clearance. ARC flash PPE required. Confined space awareness.",
    employeeIds: ["preview-tomas"],
  },
  {
    ...defaults,
    id: "preview-location-bmc1",
    customerId: "preview-baylor",
    code: "BMC-1",
    name: "Main Hospital — Loading Dock D",
    addressLine1: "3500 Gaston Ave",
  },
  {
    ...defaults,
    id: "preview-location-bmc2",
    customerId: "preview-baylor",
    code: "BMC-2",
    name: "Central Plant",
    addressLine1: "3600 Gaston Ave",
  },
  {
    ...defaults,
    id: "preview-location-plnpw",
    customerId: "preview-plano",
    code: "PLN-PW",
    name: "Public Works Facility",
    addressLine1: "1520 K Ave",
    city: "Plano",
  },
  {
    ...defaults,
    id: "preview-location-tri1",
    customerId: "preview-trinity",
    code: "TRI-1",
    name: "Trinity Plant — Building 4",
    addressLine1: "2650 N Stemmons Fwy",
  },
];
export const serviceLocationsPreview: ServiceLocationsPreview = {
  locations,
  customers,
  employees,
};
