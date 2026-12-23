import type {
  Customer,
  CustomerPreviewDetail,
} from "@/features/customers/customer.types";
import type { DispatchOrder } from "@/features/dispatch/dispatch.types";
import type { Project } from "@/features/projects/projects.types";
import type {
  LaborReport,
  DlrEmployee,
  ReportJob,
} from "@/features/daily-labor-reports/dlr.types";
import type { SafetyReport } from "@/features/safety/safety.types";
import type { Timesheet } from "@/features/timesheets/timesheet.types";
import { dateKey } from "@/lib/date";

const accounts = [
  {
    name: "City of Plano",
    site: "Public Works Facility",
    city: "Plano",
    type: "Municipality",
    industry: "Public Works",
  },
  {
    name: "Highland Park ISD",
    site: "Highland Park Campus",
    city: "Dallas",
    type: "Government",
    industry: "Education",
  },
  {
    name: "Vistra Energy",
    site: "Mockingbird Substation",
    city: "Dallas",
    type: "Utility",
    industry: "Energy",
  },
  {
    name: "Baylor Medical Center",
    site: "Central Plant",
    city: "Dallas",
    type: "Commercial",
    industry: "Healthcare",
  },
  {
    name: "Trinity Industries",
    site: "Trinity Plant — Building 4",
    city: "Dallas",
    type: "Industrial",
    industry: "Manufacturing",
  },
] as const;
const employees: DlrEmployee[] = [
  {
    id: "preview-employee-tomas",
    name: "Tomás García",
    jobCode: "SUP",
    rate: 48,
    perDiemRate: 85,
  },
  {
    id: "preview-employee-lena",
    name: "Lena Ortiz",
    jobCode: "FM",
    rate: 42,
    perDiemRate: 75,
  },
  {
    id: "preview-employee-jake",
    name: "Jake Sullivan",
    jobCode: "JW",
    rate: 34,
    perDiemRate: 65,
  },
  {
    id: "preview-employee-amara",
    name: "Amara Okafor",
    jobCode: "JW",
    rate: 36,
    perDiemRate: 65,
  },
];
export function createMainPreview(now = new Date()) {
  const offsetDate = (days: number) => {
    const date = new Date(now);
    date.setDate(date.getDate() + days);
    return dateKey(date);
  };
  const today = offsetDate(0);
  const customers: Customer[] = accounts.map((a, i) => ({
    id: "preview-customer-" + i,
    organizationId: "preview-only",
    customerNumber: "CUS-2026-000" + (i + 1),
    name: a.name,
    legalName: a.name,
    email: "operations@customer" + (i + 1) + ".example",
    phone: "(214) 555-01" + String(20 + i),
    city: a.city,
    stateRegion: "TX",
    country: "US",
    industry: a.industry,
    customerTypeName: a.type,
    status: "active",
    defaultPriority: "normal",
    purchaseOrderRequired: i !== 0,
    customerSignatureRequired: true,
    operationalInstructions: "Confirm site contact and check in before work.",
    updatedAt: today + "T08:00:00",
  }));
  const jobRows: {
    n: string;
    title: string;
    account: number;
    status: DispatchOrder["status"];
    priority: DispatchOrder["priority"];
    day: number | null;
    hour: number;
  }[] = [
    {
      n: "00204",
      title: "Panel Upgrade — Phase 1",
      account: 4,
      status: "in_progress",
      priority: "high",
      day: 0,
      hour: 7,
    },
    {
      n: "00200",
      title: "Preventive Maintenance — Air Handlers",
      account: 0,
      status: "scheduled",
      priority: "normal",
      day: 0,
      hour: 8,
    },
    {
      n: "00201",
      title: "Condensate Pump Replacement",
      account: 1,
      status: "dispatched",
      priority: "high",
      day: 0,
      hour: 9,
    },
    {
      n: "00202",
      title: "VFD Fault Troubleshooting",
      account: 2,
      status: "on_site",
      priority: "emergency",
      day: 0,
      hour: 10,
    },
    {
      n: "00203",
      title: "Emergency Lighting Inspection",
      account: 3,
      status: "unscheduled",
      priority: "emergency",
      day: null,
      hour: 0,
    },
    {
      n: "00205",
      title: "Boiler Feedwater Valve Rebuild",
      account: 0,
      status: "pending_review",
      priority: "normal",
      day: -1,
      hour: 7,
    },
    {
      n: "00206",
      title: "Rooftop Unit Belt Replacement",
      account: 0,
      status: "waiting_parts",
      priority: "normal",
      day: 1,
      hour: 9,
    },
    {
      n: "00207",
      title: "Chiller Commissioning",
      account: 3,
      status: "waiting_customer",
      priority: "high",
      day: 2,
      hour: 7,
    },
    {
      n: "00208",
      title: "Instrumentation Loop Check",
      account: 2,
      status: "scheduled",
      priority: "normal",
      day: 3,
      hour: 8,
    },
    {
      n: "00209",
      title: "Motor Bearing Inspection",
      account: 4,
      status: "completed",
      priority: "low",
      day: -2,
      hour: 8,
    },
    {
      n: "00210",
      title: "Building Controls Survey",
      account: 1,
      status: "draft",
      priority: "normal",
      day: null,
      hour: 0,
    },
  ];
  const orders: DispatchOrder[] = jobRows.map((j, i) => {
    const scheduled =
      j.day === null
        ? ""
        : offsetDate(j.day) + "T" + String(j.hour).padStart(2, "0") + ":00:00";
    // Illustrative coordinates for the existing schematic map; not verified site locations.
    return {
      id: "preview-wo-" + j.n,
      workOrderNumber: "WO-2026-" + j.n,
      title: j.title,
      description: j.title + " — review job scope with the assigned crew.",
      customerName: accounts[j.account].name,
      siteName: accounts[j.account].site,
      priority: j.priority,
      status: j.status,
      scheduledStartAt: scheduled,
      scheduledEndAt: scheduled
        ? offsetDate(j.day ?? 0) +
          "T" +
          String(j.hour + 3).padStart(2, "0") +
          ":00:00"
        : "",
      assignedCrewName:
        j.day === null
          ? ""
          : [
              "Trinity Mechanical Crew",
              "Northgate Electrical Crew",
              "Bayou Controls Crew",
            ][i % 3],
      assignedMemberIds:
        j.day === null ? [] : [employees[i % employees.length].id],
      assignedMemberNames:
        j.day === null ? [] : [employees[i % employees.length].name],
      updated_date: today + "T07:00:00",
      latitude: 32.78 + j.account * 0.026,
      longitude: -96.84 + j.account * 0.021 + (i % 2) * 0.01,
      warnings: 0,
    };
  });
  const projectNames = [
    "Central Plant Piping Replacement",
    "Highland Park HVAC Modernization",
    "Substation SCADA Upgrade",
    "Chiller Retrofit — Phase 2",
    "Plant Electrical Upgrade",
  ];
  const projects: Project[] = projectNames.map((name, i) => ({
    id: "preview-project-" + i,
    projectNumber: "PRJ-2026-0" + String(11 + i),
    name,
    customerId: customers[i].id,
    customerName: customers[i].name,
    description: name + " — field execution and project closeout.",
    scope: "Coordinate installation, inspection and commissioning.",
    defaultWorkInstructions: "Review the work package before dispatch.",
    siteSafetyNotes: "Follow the approved site safety plan.",
    status: (["active", "active", "planned", "on_hold", "completed"] as const)[
      i
    ],
    defaultPriority: i === 2 ? "high" : "normal",
    projectManagerName: "Priya Nair",
    fieldSupervisorName: "Tomás García",
    plannedStartAt: offsetDate(-14 + i),
    plannedEndAt: offsetDate(21 + i * 4),
    contractValue: [128000, 84500, 165000, 96000, 68000][i],
    customerPoNumber: "PO-" + String(4401 + i),
    progressPercent: [65, 35, 0, 20, 100][i],
  }));
  const projectOrders = Object.fromEntries(
    projects.map((p) => [
      p.id,
      orders.filter((w) => w.customerName === p.customerName),
    ]),
  );
  const jobs: ReportJob[] = [
    ...orders.map((w) => ({
      id: w.id,
      number: w.workOrderNumber,
      name: w.title,
      customer: w.customerName,
      site: w.siteName,
      kind: "Work Order" as const,
    })),
    ...projects.map((p, i) => ({
      id: p.id,
      number: p.projectNumber,
      name: p.name,
      customer: p.customerName,
      site: accounts[i].site,
      kind: "Project" as const,
    })),
  ];
  const reports: LaborReport[] = [
    {
      id: "preview-dlr-draft-002",
      number: "DLR-NB26-002",
      job: jobs[5],
      date: today,
      employee: "Jake Sullivan",
      status: "Draft",
      hours: 0,
      crew: 0,
    },
    ...[
      "Crew Complete",
      "Awaiting Supervisor Review",
      "Approved",
      "Awaiting Customer Signature",
      "Customer Signed",
    ].map((status, i): LaborReport => ({
      id: "preview-dlr-" + i,
      number: "DLR-2026-00" + String(40 + i),
      job: jobs[i],
      date: offsetDate(-i),
      employee: employees[i % 4].name,
      status,
      hours: 16,
      crew: 2,
      detail: {
        description: "Field work and installation progress.",
        work: {
          "Work Summary":
            "Completed scheduled inspection and recorded progress.",
          "Tasks Completed": "Work package review and field inspection.",
        },
        labor: [
          { employeeId: employees[i % 4].id, hours: 8 },
          { employeeId: employees[(i + 1) % 4].id, hours: 8 },
        ],
        materials: [
          { id: "mat-" + i, description: "Installation hardware", value: 4 },
        ],
        equipment: [
          { id: "eq-" + i, description: "Service vehicle", value: 1 },
        ],
        delays:
          i === 1
            ? [
                {
                  id: "delay-1",
                  description: "Awaiting site clearance",
                  value: 20,
                },
              ]
            : [],
        miles: 24,
        mileageRate: 0.65,
        perDiemDays: {
          [employees[i % 4].id]: 1,
          [employees[(i + 1) % 4].id]: 1,
        },
        expenses: [{ id: "exp-" + i, description: "Fuel", value: 42.5 }],
      },
    })),
  ];
  const safety: SafetyReport[] = [
    "Draft",
    "In Progress",
    "Awaiting Supervisor Review",
    "Approved",
    "Revision Requested",
  ].map((status, i) => ({
    id: "preview-jsa-" + i,
    number: "JSA-2026-000" + String(11 + i),
    job: jobs[i],
    date: offsetDate(-i),
    employee: employees[i % 4].name,
    status,
    description: jobs[i].name + " — sample safety report",
    scope: "Review work scope with assigned personnel.",
    weather: "Clear",
    temperature: "",
    wind: "",
    conditions: "",
    risk: i === 2 ? "High" : "Low",
    critical: false,
    pendingSignature: i === 3,
    version: i === 4 ? 2 : 1,
    steps: [],
    hazards: [],
    acknowledgments:
      i === 3
        ? [{ id: "ack-preview", name: "Lena Ortiz", date: offsetDate(-i) }]
        : [],
  }));
  const monday = new Date(now);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate() + 6);
  const start = dateKey(monday),
    end = dateKey(sunday);
  const timesheets: Timesheet[] = (
    ["Draft", "Submitted", "Approved", "Returned for Correction"] as const
  ).map((status, i) => ({
    id: "preview-ts-" + i,
    number: "TS-2026-0000" + String(i + 1),
    employee: employees[i].name,
    role: ["Field Supervisor", "Foreman", "Technician", "Technician"][i],
    start,
    end,
    period: start + " – " + end,
    status,
    submitted: status === "Draft" ? "" : today,
    approvedBy: status === "Approved" ? "Sarah Chen" : "",
    approvedOn: status === "Approved" ? today : "",
    entries: Array.from({ length: 3 }, (_, day) => {
      const date = new Date(monday);
      date.setDate(date.getDate() + day);
      return {
        id: "entry-" + i + "-" + day,
        date: dateKey(date),
        job: jobs[i].number,
        customer: jobs[i].customer,
        project: projectNames[jobRows[i].account],
        notes: "Field service",
        regular: 8,
        overtime: day === 2 ? 2 : 0,
        doubleTime: 0,
        travel: 0.5,
        breaks: 0.5,
        pto: 0,
        commission: 0,
      };
    }),
    history:
      status === "Draft"
        ? []
        : [
            {
              id: "history-" + i,
              action: status,
              actor: status === "Submitted" ? employees[i].name : "Sarah Chen",
              date: today,
              notes:
                status === "Returned for Correction"
                  ? "Verify reported overtime."
                  : "",
            },
          ],
  }));
  const details: Record<string, CustomerPreviewDetail> = Object.fromEntries(
    customers.map((customer, i) => [
      customer.id,
      {
        sites: [accounts[i].site],
        activeProjectCount: projects.filter(
          (p) => p.customerId === customer.id && p.status === "active",
        ).length,
        orders: orders
          .filter(
            (w) =>
              w.customerName === customer.name &&
              !["completed", "cancelled"].includes(w.status),
          )
          .map((w) => w.workOrderNumber + " · " + w.title),
        projects: projects
          .filter((p) => p.customerId === customer.id)
          .map((p) => p.projectNumber + " · " + p.name),
        reports: reports
          .filter((r) => r.job.customer === customer.name)
          .map((r) => r.number + " · " + r.status),
        safety: safety
          .filter((r) => r.job.customer === customer.name)
          .map((r) => r.number + " · " + r.status),
      },
    ]),
  );
  return {
    orders,
    customers: { customers, details },
    projects: { projects, customers, orders: projectOrders },
    dlrs: { reports, jobs, employees },
    safety: { reports: safety, jobs },
    timesheets,
  };
}
