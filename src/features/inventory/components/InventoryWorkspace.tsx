import { InventoryView } from "./InventoryView";
import { InventoryDetail } from "./InventoryDetail";

export async function InventoryWorkspace({ itemId }: { itemId?: string }) {
  // The fixture module is reachable only in an explicitly enabled dev build.
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_INVENTORY_PREVIEW === "true"
  ) {
    const {
      inventoryPreviewItems,
      getInventoryPreviewDetail,
      inventoryPreviewFormOptions,
    } = await import("@/fixtures/inventory-preview");
    return itemId ? (
      <InventoryDetail
        detail={getInventoryPreviewDetail(itemId)}
        formOptions={inventoryPreviewFormOptions}
        preview
      />
    ) : (
      <InventoryView
        items={inventoryPreviewItems}
        formOptions={inventoryPreviewFormOptions}
        preview
      />
    );
  }

  return itemId ? <InventoryDetail /> : <InventoryView />;
}
