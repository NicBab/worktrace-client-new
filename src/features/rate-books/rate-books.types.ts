export const assignments = [
  "Company default",
  "Customer",
  "Project",
  "Work order",
  "Location",
] as const;
export const statuses = ["Draft", "Active", "Retired"] as const;
export type Assignment = (typeof assignments)[number];
export type BookStatus = (typeof statuses)[number];
export type RateKind = "labor" | "equipment" | "travel" | "materials";

export interface EffectiveWindow {
  effectiveFrom: string;
  effectiveTo: string;
  active: boolean;
}
export interface RateEntry extends EffectiveWindow {
  id: string;
  kind: RateKind;
  name: string;
  unit: string;
  category: string;
  assetId: string;
  unitNumber: string;
  billing: number;
  internalCost: number;
  burden: number;
  overtime: number;
  doubleTime: number;
  holiday: number;
  emergency: number;
  travel: number;
  standby: number;
  minimum: number;
  overtimeCost: number;
  doubleTimeCost: number;
  includedUsage: number;
  overage: number;
  markup: number;
  fixedMarkup: number;
  fixedPrice: number;
  materialType: string;
  pricingMethod: string;
}
export interface RateBook extends EffectiveWindow {
  id: string;
  name: string;
  description: string;
  assignment: Assignment;
  targetId: string;
  targetName: string;
  customerName: string;
  status: BookStatus;
  version: number;
  lineageId: string;
  replacesName?: string;
  rates: RateEntry[];
}
export interface AssignmentTarget {
  id: string;
  type: Exclude<Assignment, "Company default">;
  name: string;
  customer: string;
}
export interface AssetOption {
  id: string;
  name: string;
  category: string;
  unitNumber: string;
}
export interface RateBooksPreview {
  books: RateBook[];
  targets: AssignmentTarget[];
  assets: AssetOption[];
}
