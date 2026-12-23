export type InvoiceStatus =
  | "draft"
  | "internal_review"
  | "approved"
  | "queued_for_delivery"
  | "sent"
  | "viewed"
  | "partially_paid"
  | "paid"
  | "overdue"
  | "disputed"
  | "void_pending"
  | "voided"
  | "written_off"
  | "export_pending"
  | "exported"
  | "export_failed";
export type InvoiceSyncStatus =
  | "not_synced"
  | "pending"
  | "syncing"
  | "synced"
  | "failed"
  | "conflict"
  | "requires_mapping"
  | "disconnected"
  | "ignored";
export type InvoiceBillingMethod =
  | "time_and_material"
  | "fixed_price"
  | "milestone"
  | "progress"
  | "cost_plus"
  | "not_to_exceed"
  | "unit_price"
  | "recurring"
  | "no_charge"
  | "internal";
export type InvoiceDeliveryStatus =
  | "not_sent"
  | "queued"
  | "sent"
  | "delivered"
  | "viewed"
  | "bounced"
  | "failed";
export type InvoiceLineSource =
  | "labor"
  | "material"
  | "equipment"
  | "expense"
  | "milestone"
  | "fixed_price"
  | "manual"
  | "change_order";

export interface InvoiceRecord {
  id: string;
  number: string;
  customerName: string;
  invoiceDate?: string;
  dueDate?: string;
  total: number;
  balanceDue: number;
  status: InvoiceStatus;
  accountingSyncStatus?: InvoiceSyncStatus;
}

export interface InvoiceLine {
  id: string;
  sourceType: InvoiceLineSource;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface InvoiceTotalsRecord {
  subtotal: number;
  discount: number;
  tax: number;
  retainage?: number;
  paid: number;
  credits: number;
}

export interface InvoiceApproval {
  id: string;
  reviewerName?: string;
  action: string;
  comments?: string;
  date?: string;
}

export interface InvoiceDetailRecord extends InvoiceRecord {
  projectName?: string;
  billingMethod?: InvoiceBillingMethod;
  customerPoNumber?: string;
  deliveryStatus?: InvoiceDeliveryStatus;
  deliverySentAt?: string;
  customerMessage?: string;
  internalNotes?: string;
  totals?: InvoiceTotalsRecord;
  lines?: readonly InvoiceLine[];
  approvals?: readonly InvoiceApproval[];
  isImmutable?: boolean;
  voidedByName?: string;
  voidedAt?: string;
  voidReason?: string;
}
