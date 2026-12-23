import { ChangeOrdersWorkspace } from "@/features/change-orders/components/ChangeOrdersWorkspace";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <ChangeOrdersWorkspace changeOrderId={id} />;
}
