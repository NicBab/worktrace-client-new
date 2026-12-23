export type EstimateStatus =
  | "draft"
  | "internal_review"
  | "approved_for_sending"
  | "sent"
  | "viewed"
  | "changes_requested"
  | "accepted"
  | "rejected"
  | "expired"
  | "converted"
  | "superseded";

export type EstimateLineType =
  | "labor"
  | "material"
  | "equipment"
  | "subcontractor"
  | "travel"
  | "allowance"
  | "custom";

export interface EstimateRecord {
  id: string;
  number: string;
  customer: string;
  title: string;
  version: number;
  total: number;
  status: EstimateStatus;
  preparedBy?: string;
  expirationDate?: string;
  immutable: boolean;
}

export interface EstimateLine {
  id: string;
  type: EstimateLineType;
  description: string;
  quantity: number;
  unit: string;
  unitCost: number;
  unitPrice: number;
}

export interface EstimateLineDraft {
  id: string;
  type: EstimateLineType;
  description: string;
  quantity: string;
  unit: string;
  unitCost: string;
  markupPercent: string;
  unitPrice: string;
}

export interface EstimateTotals {
  lineTotal?: number;
  contingency?: number;
  subtotal: number;
  discount: number;
  taxRate: number;
  tax: number;
  total: number;
  cost: number;
  profit: number;
  margin: number;
}

export interface EstimateHistoryEntry {
  id: string;
  date?: string;
  actor?: string;
  decision: string;
  notes?: string;
}

export interface EstimateDetailRecord {
  record: EstimateRecord;
  lines?: readonly EstimateLine[];
  totals?: EstimateTotals;
  site?: string;
  project?: string;
  billingMethod?: string;
  issueDate?: string;
  salesperson?: string;
  customerPoNumber?: string;
  summary?: string;
  scope?: string;
  assumptions?: string;
  exclusions?: string;
  customerResponsibilities?: string;
  warrantyTerms?: string;
  internalNotes?: string;
  approvals?: readonly EstimateHistoryEntry[];
  responses?: readonly EstimateHistoryEntry[];
}

export interface EstimateOption {
  id: string;
  label: string;
}

export interface EstimateCustomerOption extends EstimateOption {
  locations: readonly EstimateOption[];
  projects: readonly EstimateOption[];
}

export interface EstimateAdjustments {
  contingency: string;
  discount: string;
  taxRate: string;
}
