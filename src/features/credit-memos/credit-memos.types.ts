export type CreditMemoStatus =
  | "draft"
  | "internal_review"
  | "approved"
  | "issued"
  | "applied"
  | "partially_applied"
  | "fully_applied"
  | "voided"
  | "exported";
export type CreditMemoReason =
  | "billing_error"
  | "customer_concession"
  | "returned_material"
  | "service_adjustment"
  | "duplicate_invoice"
  | "tax_correction"
  | "scope_correction"
  | "other"
  | "goodwill"
  | "billing_adjustment";
export type CreditMemoSyncStatus =
  "not_synced" | "pending" | "synced" | "failed";

export interface CreditMemoRecord {
  id: string;
  number: string;
  customerName: string;
  originalInvoiceNumber?: string;
  creditDate?: string;
  /** Historical list date when the preview references disagree. */
  displayDate?: string;
  reason: CreditMemoReason;
  total: number;
  remainingAmount: number;
  status: CreditMemoStatus;
}

export interface CreditMemoDetailRecord extends CreditMemoRecord {
  customerId?: string;
  originalInvoiceId?: string;
  reasonDetail?: string;
  currency?: string;
  subtotal?: number;
  taxAmount?: number;
  appliedAmount?: number;
  approvedByName?: string;
  issuedAt?: string;
  accountingSyncStatus?: CreditMemoSyncStatus;
  notes?: string;
  createdDate?: string;
  isSample?: boolean;
}
