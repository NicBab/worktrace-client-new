import { formatDateLabel } from "@/lib/date";
import type {
  PaymentRecord,
  PaymentStatus,
  PaymentMethod,
  PaymentInvoiceOption,
} from "./payments.types";

export const paymentStatusLabels: Record<PaymentStatus, string> = {
  pending: "Pending",
  confirmed: "Confirmed",
  partially_allocated: "Partially Allocated",
  fully_allocated: "Fully Allocated",
  reversed: "Reversed",
  failed: "Failed",
  voided: "Voided",
};

export const paymentMethodLabels: Record<PaymentMethod, string> = {
  check: "Check",
  ach: "Ach",
  credit_card: "Credit Card",
  wire: "Wire",
  cash: "Cash",
  external_accounting: "External Accounting",
  other: "Other",
};

export function filterPayments(
  records: readonly PaymentRecord[],
  search: string,
) {
  const query = search.trim().toLowerCase();
  return records.filter((record) =>
    [
      record.number,
      record.customerName,
      formatDateLabel(record.paymentDate ?? ""),
      paymentMethodLabels[record.method],
      paymentStatusLabels[record.status],
      record.referenceNumber ?? "",
    ].some((value) => value.toLowerCase().includes(query)),
  );
}

export function canAllocatePayment(record: PaymentRecord) {
  return (
    record.unallocatedAmount > 0 &&
    ["confirmed", "partially_allocated"].includes(record.status)
  );
}

export function validatePaymentAllocation(
  record: PaymentRecord,
  invoiceOptions: readonly PaymentInvoiceOption[],
  invoiceId: string,
  amount: string,
): string | undefined {
  if (!canAllocatePayment(record)) return "This payment cannot be allocated.";
  const invoice = invoiceOptions.find((option) => option.id === invoiceId);
  if (!invoice || invoice.balanceDue <= 0)
    return "Select an open invoice for this customer.";
  const trimmed = amount.trim();
  const value = Number(trimmed);
  if (
    !/^\d+(\.\d{1,2})?$/.test(trimmed) ||
    !Number.isFinite(value) ||
    value <= 0 ||
    !Number.isSafeInteger(Math.round(value * 100))
  )
    return "Enter a positive amount with no more than two decimal places.";
  const amountCents = Math.round(value * 100);
  if (amountCents > Math.round(record.unallocatedAmount * 100))
    return "Amount exceeds the unallocated payment balance.";
  if (amountCents > Math.round(invoice.balanceDue * 100))
    return "Amount exceeds the selected invoice balance.";
}
