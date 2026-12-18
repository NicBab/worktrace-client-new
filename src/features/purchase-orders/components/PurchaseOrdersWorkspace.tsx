import { PurchaseOrdersView } from "./PurchaseOrdersView";
import { PurchaseOrderDetail } from "./PurchaseOrderDetail";
import { PurchaseOrderCreate } from "./PurchaseOrderCreate";

export async function PurchaseOrdersWorkspace({ orderId, create = false }: {
  orderId?: string;
  create?: boolean;
}) {
  if (process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_PURCHASE_ORDERS_PREVIEW === "true") {
    const { purchaseOrderPreviewRecords, purchaseOrderPreviewToReorderCount, getPurchaseOrderPreviewDetail, purchaseOrderPreviewOptions } = await import("@/fixtures/purchase-orders-preview");
    if (create) return <PurchaseOrderCreate options={purchaseOrderPreviewOptions} preview />;
    if (orderId) return <PurchaseOrderDetail
      detail={getPurchaseOrderPreviewDetail(orderId)}
      items={purchaseOrderPreviewOptions.items}
      preview
    />;
    return <PurchaseOrdersView
      orders={purchaseOrderPreviewRecords}
      toReorderCount={purchaseOrderPreviewToReorderCount}
      preview
    />;
  }
  if (create) return <PurchaseOrderCreate />;
  if (orderId) return <PurchaseOrderDetail />;
  return <PurchaseOrdersView />;
}
