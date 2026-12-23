import { InvoicesWorkspace } from "@/features/invoices/components/InvoicesWorkspace";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <InvoicesWorkspace invoiceId={id} />;
}
