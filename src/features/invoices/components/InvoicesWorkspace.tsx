import { dateKey } from "@/lib/date";
import { InvoiceCreate } from "./InvoiceCreate";
import { InvoiceDetail } from "./InvoiceDetail";
import { InvoicesView } from "./InvoicesView";

export async function InvoicesWorkspace({
  invoiceId,
  create = false,
}: {
  invoiceId?: string;
  create?: boolean;
}) {
  const preview =
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FINANCIAL_PREVIEW === "true";
  if (create)
    return (
      <InvoiceCreate preview={preview} initialDate={dateKey(new Date())} />
    );
  if (preview) {
    const { invoicePreviewRecords } =
      await import("@/fixtures/invoices-preview");
    if (invoiceId)
      return (
        <InvoiceDetail
          record={invoicePreviewRecords.find(
            (record) => record.id === invoiceId,
          )}
          preview
        />
      );
    return <InvoicesView records={invoicePreviewRecords} preview />;
  }
  return invoiceId ? <InvoiceDetail /> : <InvoicesView />;
}
