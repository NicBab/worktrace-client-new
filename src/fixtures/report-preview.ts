import type { Entry } from "@/features/timesheets/employee-timesheet.types";
import type {
  EmployeeReport,
  JobSource,
} from "@/features/reports/report.types";
export const previewJobs: JobSource[] = [
  ...[
    ["00204", "Panel Upgrade — Phase 1", "Trinity Industries"],
    ["00200", "Preventive Maintenance — Air Handlers", "City of Plano"],
    ["00201", "Condensate Pump Replacement", "Highland Park ISD"],
    ["00202", "VFD Fault Troubleshooting", "Vistra Energy"],
    ["00203", "Emergency Lighting Inspection", "Baylor Medical Center"],
    ["00205", "Boiler Feedwater Valve Rebuild", "City of Plano"],
    ["00206", "Rooftop Unit Belt Replacement", "City of Plano"],
  ].map(([n, name, customer]): JobSource => ({
    id: `wo-${n}`,
    kind: "workOrder",
    number: `WO-2026-${n}`,
    name,
    customer,
    site: "Public Works Facility",
  })),
  ...[
    ["011", "Central Plant Piping Replacement", "City of Plano"],
    ["012", "Highland Park HVAC Modernization", "Highland Park ISD"],
    ["013", "Substation Battery Replacement", "Vistra Energy"],
    ["003", "Chiller Retrofit — Phase 2", "Baylor Medical Center"],
    ["007", "Substation SCADA Upgrade", "Vistra Energy"],
  ].map(([n, name, customer]): JobSource => ({
    id: `prj-${n}`,
    kind: "project",
    number: `PRJ-2026-${n}`,
    name,
    customer,
    projectNumber: `PRJ-2026-${n}`,
  })),
];
export const previewRecords: EmployeeReport[] = [
  ...["Draft", "Crew Complete", "Awaiting Supervisor Review", "Approved"].map(
    (status, i): EmployeeReport => ({
      id: `preview-dlr-${i}`,
      kind: "dlr",
      number: [
        "DLR-NB26-001",
        "DLR-2026-0040",
        "DLR-2026-0041",
        "DLR-2026-0042",
      ][i],
      job: "WO-2026-000139",
      jobName: previewJobs[i].name,
      customer: previewJobs[i].customer,
      workDate: "2026-12-15",
      hours: [0, 24, 32, 40][i],
      status,
    }),
  ),
  {
    id: "preview-ts-4",
    kind: "timesheets",
    number: "TS-2026-00004",
    workDate: "2026-11-30",
    weekLabel: "Nov 30 – Dec 6, 2026",
    hours: 29,
    status: "Returned for Correction",
    correctionReason:
      "Tuesday shows 12 regular hours but the DLR for that day records 10. Please correct and resubmit.",
  },
];

export function previewTimesheetEntries(): Entry[] {
  return [8, 12, 8].map((h, i) => ({
    date: `2026-${i === 0 ? "11-30" : i === 1 ? "12-01" : "12-02"}`,
    job: "WO-2026-000131",
    customer: "Vistra Energy",
    notes: "",
    hours: [h, i === 2 ? 1 : 0, 0, 0, 0, 0, 0],
  }));
}
