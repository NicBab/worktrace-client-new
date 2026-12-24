import type {
  RateBooksPreview,
  RateEntry,
  RateKind,
} from "@/features/rate-books/rate-books.types";
import { blankBook, blankRate } from "@/features/rate-books/rate-books.utils";

function row(kind: RateKind, id: string, data: Partial<RateEntry>): RateEntry {
  return { ...blankRate(kind, id, "2026-12-22"), ...data };
}

const labor = [
  ["Superintendent", 145, 68, 19, 218, 290],
  ["Journeyman", 95, 42, 12, 143, 190],
  ["Master Electrician", 155, 72, 21, 233, 310],
  ["General Foreman", 135, 62, 18, 203, 270],
  ["Foreman", 115, 52, 15, 173, 230],
  ["Apprentice", 62, 28, 8, 93, 124],
  ["Project Manager", 165, 75, 22, 248, 330],
] as const;
const equipment = [
  ["Enclosed Trailer 20ft", "Trailer", 75, 22, 0],
  ["Greenlee Cable Puller", "Tool", 95, 35, 0],
  ["Kubota SVL95 Tracked Loader", "Heavy Equipment", 385, 180, 48],
  ["Ford F-250 Super Duty", "Vehicle", 145, 68, 18],
] as const;
const travel = [
  ["Lodging", "night", 165, 165],
  ["Mileage", "mile", 1, 1],
  ["Mobilization", "flat_charge", 350, 120],
  ["Per diem", "day", 145, 145],
] as const;
const materials = [
  ["Pressure Sensor - 0-100 PSI", 28],
  ["20A Single Pole Breaker", 30],
  ['3/4" EMT Conduit (10ft)', 25],
  ["Bearing - SKF 6205-2RS", 35],
  ["12/2 Romex NM-B Wire (250ft)", 25],
] as const;

const rates = [
  ...labor.map(
    ([name, billing, internalCost, burden, overtime, doubleTime], i) =>
      row("labor", `labor-${i}`, {
        name,
        billing,
        internalCost,
        burden,
        overtime,
        doubleTime,
      }),
  ),
  ...equipment.map(([name, category, billing, internalCost, overage], i) =>
    row("equipment", `equipment-${i}`, {
      name,
      category,
      billing,
      internalCost,
      overage,
      unit: "day",
      minimum: billing,
      assetId: `asset-${i}`,
    }),
  ),
  ...travel.map(([name, unit, billing, internalCost], i) =>
    row("travel", `travel-${i}`, { name, unit, billing, internalCost }),
  ),
  ...materials.map(([name, markup], i) =>
    row("materials", `material-${i}`, { name, markup }),
  ),
];
export const rateBooksPreview: RateBooksPreview = {
  books: [
    {
      ...blankBook("standard-v2"),
      name: "Meridian Standard Rate Book 2026 v2",
      lineageId: "standard-v1",
      version: 2,
      replacesName: "Meridian Standard Rate Book 2026",
      effectiveFrom: "2026-12-22",
      rates,
    },
    {
      ...blankBook("standard-v1"),
      name: "Meridian Standard Rate Book 2026",
      status: "Retired",
      active: false,
      effectiveFrom: "2026-01-01",
      effectiveTo: "2026-12-21",
      rates: rates.map((r) => ({
        ...r,
        id: `old-${r.id}`,
        effectiveFrom: "2026-01-01",
        effectiveTo: "2026-12-21",
      })),
    },
    {
      ...blankBook("plano"),
      name: "City of Plano Contract Rates",
      assignment: "Customer",
      customerName: "City of Plano",
      targetName: "City of Plano",
      targetId: "customer-plano",
      status: "Active",
      effectiveFrom: "2026-01-01",
    },
    {
      ...blankBook("service"),
      name: "Standard Service Rates 2026",
      status: "Active",
      effectiveFrom: "2026-01-01",
    },
    { ...blankBook("emergency"), name: "After-Hours Emergency Rates" },
  ],
  targets: [
    {
      id: "customer-plano",
      type: "Customer",
      name: "City of Plano",
      customer: "City of Plano",
    },
    {
      id: "customer-baylor",
      type: "Customer",
      name: "Baylor Medical Center",
      customer: "Baylor Medical Center",
    },
    {
      id: "customer-highland",
      type: "Customer",
      name: "Highland Park ISD",
      customer: "Highland Park ISD",
    },
    {
      id: "customer-vistra",
      type: "Customer",
      name: "Vistra Energy",
      customer: "Vistra Energy",
    },
    {
      id: "customer-trinity",
      type: "Customer",
      name: "Trinity Industries",
      customer: "Trinity Industries",
    },
    {
      id: "project-plano",
      type: "Project",
      name: "Central Plant Piping Replacement",
      customer: "City of Plano",
    },
    {
      id: "project-highland",
      type: "Project",
      name: "Highland Park HVAC Modernization",
      customer: "Highland Park ISD",
    },
    {
      id: "wo-204",
      type: "Work order",
      name: "WO-2026-00204 · Panel Upgrade — Phase 1",
      customer: "Trinity Industries",
    },
    {
      id: "wo-200",
      type: "Work order",
      name: "WO-2026-00200 · Preventive Maintenance — Air Handlers",
      customer: "City of Plano",
    },
    {
      id: "site-bmc",
      type: "Location",
      name: "Main Hospital — Loading Dock D",
      customer: "Baylor Medical Center",
    },
    {
      id: "site-plano",
      type: "Location",
      name: "Public Works Facility",
      customer: "City of Plano",
    },
  ],
  assets: equipment.map(([name, category], i) => ({
    id: `asset-${i}`,
    name,
    category,
    unitNumber: "",
  })),
};
