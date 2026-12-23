import type {
  ServiceCustomerOption,
  ServiceEmployeeOption,
  ServiceLocationDraft,
  ServiceLocationRecord,
} from "./service-locations.types";

export function locationCustomerName(
  location: ServiceLocationDraft,
  customers: readonly ServiceCustomerOption[],
) {
  return (
    customers.find((customer) => customer.id === location.customerId)?.name ??
    "—"
  );
}
export function locationCity(location: ServiceLocationDraft) {
  return [location.city, location.state].filter(Boolean).join(", ");
}
export function locationAddress(location: ServiceLocationDraft) {
  return [location.addressLine1, locationCity(location)]
    .filter(Boolean)
    .join(", ");
}
export function locationEmployeeAccess(
  location: ServiceLocationDraft,
  employees: readonly ServiceEmployeeOption[],
) {
  if (!location.employeeIds.length) return "All employees";
  return location.employeeIds
    .map(
      (id) =>
        employees.find((employee) => employee.id === id)?.name ??
        "Unknown member",
    )
    .join(", ");
}
export function filterServiceLocations(
  locations: readonly ServiceLocationRecord[],
  customers: readonly ServiceCustomerOption[],
  search: string,
) {
  const query = search.trim().toLowerCase();
  return locations.filter((location) =>
    [
      location.code,
      location.name,
      locationCustomerName(location, customers),
      locationAddress(location),
    ].some((value) => value.toLowerCase().includes(query)),
  );
}
export function validateServiceLocation(
  draft: ServiceLocationDraft,
  customers: readonly ServiceCustomerOption[],
  employees: readonly ServiceEmployeeOption[],
) {
  if (!customers.some((customer) => customer.id === draft.customerId))
    return "Select a customer.";
  if (!draft.name.trim()) return "Enter a location name.";
  if (
    draft.employeeIds.some(
      (id) => !employees.some((employee) => employee.id === id),
    )
  )
    return "Select valid team members.";
  return undefined;
}
export function locationCsvRows(
  locations: readonly ServiceLocationRecord[],
  customers: readonly ServiceCustomerOption[],
  employees: readonly ServiceEmployeeOption[],
) {
  return [
    [
      "Location code",
      "Location name",
      "Address",
      "Customer",
      "City",
      "Employee access",
      "Customer portal",
      "Active",
    ],
    ...locations.map((location) => [
      location.code,
      location.name,
      locationAddress(location),
      locationCustomerName(location, customers),
      locationCity(location),
      locationEmployeeAccess(location, employees),
      location.portalAccess ? "Enabled" : "Disabled",
      location.active ? "Active" : "Inactive",
    ]),
  ];
}
