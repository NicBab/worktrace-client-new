export const safetyFields = [
  "Job Description",
  "Scope of Work",
  "Weather Summary",
  "Temperature",
  "Wind",
  "Site Conditions",
];
export const safetySections = [
  {
    name: "Work Steps",
    countLabel: "step(s)",
    singular: "Step",
    empty: "No work steps",
    fields: ["Description"],
  },
  {
    name: "Hazard Identification",
    countLabel: "hazard(s)",
    singular: "Hazard",
    empty: "No hazards identified",
    fields: ["Hazard", "Risk", "Controls"],
  },
  {
    name: "Crew Acknowledgments",
    countLabel: "acknowledgment(s)",
    singular: "",
    empty: "No crew acknowledgments",
    fields: [],
  },
];
