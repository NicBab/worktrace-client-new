import { PaymentsWorkspace } from "@/features/payments/components/PaymentsWorkspace";
export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PaymentsWorkspace paymentId={id} />;
}
