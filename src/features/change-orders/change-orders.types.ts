export type ChangeOrderStatus =
  | "approved"
  | "pending"
  | "sent"
  | "draft"
  | "accepted"
  | "rejected"
  | "applied"
  | "superseded";

export interface ChangeOrderRecord {
  id: string;
  number: string;
  customer?: string;
  project: string;
  title: string;
  version: number;
  priceImpact: number;
  status: ChangeOrderStatus;
  reason: string;
}

export interface ChangeOrderLine {
  id: string;
  type: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface ChangeOrderDetailRecord extends ChangeOrderRecord {
  costImpact?: number;
  scheduleImpactDays?: number;
  description?: string;
  requestedBy?: string;
  lines?: readonly ChangeOrderLine[];
}
