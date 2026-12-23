export type PaymentStatus =
  | "pending"
  | "confirmed"
  | "partially_allocated"
  | "fully_allocated"
  | "reversed"
  | "failed"
  | "voided";
export type PaymentMethod =
  | "check"
  | "ach"
  | "credit_card"
  | "wire"
  | "cash"
  | "external_accounting"
  | "other";

export interface PaymentRecord {
  id: string;
  number: string;
  customerName: string;
  paymentDate?: string;
  amount: number;
  allocatedAmount: number;
  unallocatedAmount: number;
  method: PaymentMethod;
  status: PaymentStatus;
  referenceNumber?: string;
}

export interface PaymentAllocation {
  id: string;
  invoiceId?: string;
  invoiceNumber: string;
  amount: number;
  appliedAt?: string;
  appliedByName?: string;
}

export interface PaymentDetailRecord extends PaymentRecord {
  allocations?: readonly PaymentAllocation[];
}

/** Open, customer-scoped invoice choices supplied by the data boundary. */
export interface PaymentInvoiceOption {
  id: string;
  number: string;
  balanceDue: number;
}
