import type {
  PaymentDetailRecord,
  PaymentInvoiceOption,
} from "@/features/payments/payments.types";
import { invoicePreviewRecords } from "./invoices-preview";

// Relationship resolution is limited to these synthetic records; names are not production authorization.
const paidInvoice = invoicePreviewRecords.find(
  (row) =>
    row.number === "INV-2026-000089" &&
    row.customerName === "Highland Park ISD",
);
export const paymentPreviewRecords: readonly PaymentDetailRecord[] = [
  {
    id: "preview-pmt-0030",
    number: "PMT-2026-0030",
    customerName: "City of Plano",
    paymentDate: "2026-12-11",
    amount: 3800,
    allocatedAmount: 3800,
    unallocatedAmount: 0,
    method: "check",
    status: "confirmed",
  },
  {
    id: "preview-pmt-0031",
    number: "PMT-2026-0031",
    customerName: "Highland Park ISD",
    paymentDate: "2026-12-05",
    amount: 6250,
    allocatedAmount: 6250,
    unallocatedAmount: 0,
    method: "ach",
    status: "confirmed",
  },
  {
    id: "preview-pmt-0032",
    number: "PMT-2026-0032",
    customerName: "Vistra Energy",
    paymentDate: "2026-11-29",
    amount: 8700,
    allocatedAmount: 8700,
    unallocatedAmount: 0,
    method: "credit_card",
    status: "pending",
  },
  {
    id: "preview-pmt-0033",
    number: "PMT-2026-0033",
    customerName: "Baylor Medical Center",
    paymentDate: "2026-11-23",
    amount: 11150,
    allocatedAmount: 11150,
    unallocatedAmount: 0,
    method: "check",
    status: "confirmed",
  },
  {
    id: "preview-pmt-000053",
    number: "PMT-2026-000053",
    customerName: "Vistra Energy",
    paymentDate: "2026-07-19",
    amount: 28001,
    allocatedAmount: 0,
    unallocatedAmount: 28001,
    method: "wire",
    status: "confirmed",
    allocations: [],
  },
  {
    id: "preview-pmt-000051",
    number: "PMT-2026-000051",
    customerName: "Highland Park ISD",
    paymentDate: "2026-07-11",
    amount: 21000,
    allocatedAmount: 21000,
    unallocatedAmount: 0,
    method: "ach",
    status: "fully_allocated",
    referenceNumber: "ACH-HPISD-0712",
    allocations: [
      {
        id: "preview-pmt-000051-allocation-1",
        invoiceId: paidInvoice?.id,
        invoiceNumber: "INV-2026-000089",
        amount: 21000,
        appliedAt: "2026-07-12",
        appliedByName: "Sarah Chen",
      },
    ],
  },
  {
    id: "preview-pmt-000049",
    number: "PMT-2026-000049",
    customerName: "City of Plano",
    paymentDate: "2026-06-30",
    amount: 6200,
    allocatedAmount: 6200,
    unallocatedAmount: 0,
    method: "check",
    status: "fully_allocated",
  },
];

export function getPaymentPreviewInvoiceOptions(
  record: PaymentDetailRecord,
): PaymentInvoiceOption[] {
  return invoicePreviewRecords
    .filter(
      (row) =>
        row.customerName === record.customerName &&
        row.balanceDue > 0 &&
        ["sent", "viewed", "partially_paid", "overdue"].includes(row.status),
    )
    .map((row) => ({
      id: row.id,
      number: row.number,
      balanceDue: row.balanceDue,
    }));
}
