export type BillingCandidateStatus =
  | "not_ready"
  | "ready_for_review"
  | "in_review"
  | "approved_for_invoice"
  | "held"
  | "excluded"
  | "added_to_invoice";
export type BillingMethod =
  "time_and_material" | "progress_billing" | "milestone" | "fixed_price";
export type BillingSourceType =
  "labor" | "material" | "expense" | "equipment" | "subcontractor" | "other";
export type BillingReviewAction = "approve" | "hold";

export interface BillingCandidate {
  id: string;
  displayDate: string;
  customerName: string;
  workOrderNumber: string;
  sourceType: BillingSourceType;
  sourceDescription: string;
  billingMethod: BillingMethod;
  proposedAmount: number;
  marginPercent: number;
  status: BillingCandidateStatus;
  serviceDate?: string;
  adjustedQuantity?: number;
  notes?: string;
  rateBookName?: string;
  rateBookId?: string;
  customerId?: string;
  extendedCost?: number;
  calculatedUnitPrice?: number;
  adjustedUnitPrice?: number;
  quantity?: number;
  unit?: string;
  costCodeName?: string;
  unitCost?: number;
  costCodeId?: string;
  workOrderId?: string;
  createdDate?: string;
  isSample?: boolean;
}
