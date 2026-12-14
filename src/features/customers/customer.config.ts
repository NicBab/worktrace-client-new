export const customerTypes = [
  "Commercial",
  "Industrial",
  "Government",
  "Municipality",
  "Utility",
  "Contractor",
  "Residential",
  "Internal",
];
export const customerStatuses = ["prospect", "active", "on_hold", "inactive"];
export const industries = [
  "Healthcare",
  "Manufacturing",
  "Public Works",
  "Power Generation",
  "Education",
  "Oil & Gas",
  "Commercial Real Estate",
  "Data Center",
  "Other",
];
export const label = (s: string) =>
  s.replaceAll("_", " ").replace(/\b\w/g, (x) => x.toUpperCase());
