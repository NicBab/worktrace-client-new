import { PaymentsView } from "./PaymentsView";
import { PaymentDetail } from "./PaymentDetail";

export async function PaymentsWorkspace({
  paymentId,
}: { paymentId?: string } = {}) {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FINANCIAL_PREVIEW === "true"
  ) {
    const { paymentPreviewRecords, getPaymentPreviewInvoiceOptions } =
      await import("@/fixtures/payments-preview");
    if (paymentId) {
      const record = paymentPreviewRecords.find((row) => row.id === paymentId);
      return (
        <PaymentDetail
          record={record}
          invoiceOptions={record ? getPaymentPreviewInvoiceOptions(record) : []}
          preview
        />
      );
    }
    return <PaymentsView records={paymentPreviewRecords} preview />;
  }
  return paymentId ? <PaymentDetail /> : <PaymentsView />;
}
