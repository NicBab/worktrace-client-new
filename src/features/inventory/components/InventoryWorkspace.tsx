import { InventoryView } from "./InventoryView";
import { InventoryDetail } from "./InventoryDetail";

export async function InventoryWorkspace({ itemId }: { itemId?: string }) {
  // The fixture module is reachable only in an explicitly enabled dev build.
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_INVENTORY_PREVIEW === "true"
  ) {
    const { inventoryPreviewItems, getInventoryPreviewDetail } = await import(
      "@/fixtures/inventory-preview"
    );
    return itemId ? (
      <InventoryDetail detail={getInventoryPreviewDetail(itemId)} preview />
    ) : (
      <InventoryView items={inventoryPreviewItems} preview />
    );
  }

  return itemId ? <InventoryDetail /> : <InventoryView />;
}
