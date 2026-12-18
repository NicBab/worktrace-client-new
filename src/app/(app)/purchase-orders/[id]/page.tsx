import { PurchaseOrdersWorkspace } from "@/features/purchase-orders/components/PurchaseOrdersWorkspace";

export default async function Page({ params }: { params: Promise<{ id: string; }>; }) {
  const { id } = await params;
  return <PurchaseOrdersWorkspace orderId={id} />;
}
