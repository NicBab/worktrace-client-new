export const laborFields = [
  "Work Summary",
  "Progress Notes",
  "Tasks Completed",
  "Tasks Remaining",
  "Issues Discovered",
  "Next Planned Activity",
  "Customer-Visible Notes",
  "Internal Notes",
];
export const weather = [
  "Condition",
  "Temperature",
  "Wind",
  "Precipitation",
  "Ground Conditions",
  "Visibility",
];
export const laborSections = [
  {
    name: "Labor Entries",
    countLabel: "entry(s)",
    singular: "Labor Entry",
    empty: "No labor entries",
    fields: ["Worker", "Regular hours", "Overtime hours", "Notes"],
  },
  {
    name: "Materials",
    countLabel: "item(s)",
    singular: "Material",
    empty: "No materials recorded",
    fields: ["Material", "Quantity", "Unit", "Notes"],
  },
  {
    name: "Equipment",
    countLabel: "item(s)",
    singular: "Equipment",
    empty: "No equipment recorded",
    fields: ["Equipment", "Hours", "Notes"],
  },
  {
    name: "Delays & Downtime",
    countLabel: "item(s)",
    singular: "Delay",
    empty: "No delays recorded",
    fields: ["Reason", "Hours", "Notes"],
  },
];
