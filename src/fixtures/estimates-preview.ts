import type {
  EstimateCustomerOption,
  EstimateDetailRecord,
  EstimateLine,
  EstimateRecord,
} from "@/features/estimates/estimates.types";
import { previewJobs } from "./report-preview";

const rows = [
  [
    "EST-2026-0042",
    "Baylor Medical Center",
    "Annual Service Agreement — 2027",
    1,
    68522,
    "superseded",
    "Priya Nair",
    "2027-01-26",
  ],
  [
    "EST-2026-0042",
    "Baylor Medical Center",
    "Annual Service Agreement — 2027",
    2,
    68522,
    "draft",
    "Priya Nair",
    "2027-01-26",
  ],
  [
    "EST-2026-0040",
    "Highland Park ISD",
    "Pump Station Controls Upgrade",
    1,
    20026,
    "sent",
    "Priya Nair",
    "2027-01-08",
  ],
  [
    "EST-2026-0041",
    "Vistra Energy",
    "Chiller Plant Optimization",
    1,
    44274,
    "draft",
    "Priya Nair",
    "2027-01-17",
  ],
  [
    "EST-2026-000137",
    "City of Plano",
    "Municipal Facility — Preventive Maintenance Contract (Annual)",
    1,
    18000,
    "draft",
    "Sarah Chen",
    "2026-08-20",
  ],
  [
    "EST-2026-000139",
    "Highland Park ISD",
    "Highland Park HS — Electrical Panel Upgrade",
    1,
    42000,
    "accepted",
    "Sarah Chen",
    "2026-07-19",
  ],
  [
    "EST-2026-000142",
    "Vistra Energy",
    "Substation SCADA System Upgrade — Full Scope",
    1,
    91471,
    "sent",
    "Sarah Chen",
    "2026-08-08",
  ],
] as const;

export const estimatePreviewRecords: readonly EstimateRecord[] = rows.map(
  ([
    number,
    customer,
    title,
    version,
    total,
    status,
    preparedBy,
    expirationDate,
  ]) => ({
    id: `preview-${number.toLowerCase()}-v${version}`,
    number,
    customer,
    title,
    version,
    total,
    status,
    preparedBy,
    expirationDate,
    immutable: status !== "draft",
  }),
);

// Preserve the historical KPI and stored quote totals from the references.
// The visible rounded list values and visible line subset do not reconcile to them.
export const estimatePreviewPipeline = 352816;

const lines: readonly EstimateLine[] = [
  {
    id: "preview-est-line-1",
    type: "labor",
    description: "Foreman — Panel Upgrade Supervision",
    quantity: 32,
    unit: "hour",
    unitCost: 52,
    unitPrice: 115,
  },
  {
    id: "preview-est-line-2",
    type: "labor",
    description: "Journeyman — Panel Installation",
    quantity: 120,
    unit: "hour",
    unitCost: 42,
    unitPrice: 95,
  },
  {
    id: "preview-est-line-3",
    type: "material",
    description: "800A Main Distribution Panel",
    quantity: 2,
    unit: "each",
    unitCost: 6500,
    unitPrice: 8450,
  },
  {
    id: "preview-est-line-4",
    type: "material",
    description: "Surge Protection Device",
    quantity: 2,
    unit: "each",
    unitCost: 1200,
    unitPrice: 1560,
  },
  {
    id: "preview-est-line-5",
    type: "equipment",
    description: "Kubota Loader — Material Handling",
    quantity: 2,
    unit: "day",
    unitCost: 180,
    unitPrice: 385,
  },
];

export function getEstimatePreviewDetail(
  id: string,
): EstimateDetailRecord | undefined {
  const record = estimatePreviewRecords.find((estimate) => estimate.id === id);
  if (!record) return undefined;
  if (record.number !== "EST-2026-000139") return { record };
  return {
    record,
    lines,
    totals: {
      subtotal: 42000,
      discount: 0,
      taxRate: 0,
      tax: 0,
      total: 42000,
      cost: 27300,
      profit: 14700,
      margin: 35,
    },
    billingMethod: "Fixed Price",
    issueDate: "2026-06-19",
    scope:
      "Replace 2 x 800A main distribution panels, upgrade feeders, install new surge protection, and perform load testing.",
    assumptions:
      "Work performed during summer break. Existing switchgear in good condition.",
    exclusions: "Generator installation and fire alarm system modifications.",
    approvals: [],
    responses: [],
  };
}

export const estimatePreviewCustomers: readonly EstimateCustomerOption[] = [
  ...new Set(estimatePreviewRecords.map((record) => record.customer)),
  "Trinity Industries",
].map((customer) => ({
  id: `preview-customer-${customer.toLowerCase().replaceAll(" ", "-")}`,
  label: customer,
  // Reuse known project references rather than fabricate site associations.
  locations: [],
  projects: previewJobs
    .filter((job) => job.customer === customer && job.kind === "project")
    .map((job) => ({ id: job.id, label: job.name })),
}));
