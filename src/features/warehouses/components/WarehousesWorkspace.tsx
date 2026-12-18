import { WarehousesView } from "./WarehousesView";
import { WarehouseDetail } from "./WarehouseDetail";

export async function WarehousesWorkspace({
  warehouseId,
}: {
  warehouseId?: string;
}) {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_WAREHOUSES_PREVIEW === "true"
  ) {
    const { warehousePreviewRecords, getWarehousePreviewDetail } =
      await import("@/fixtures/warehouses-preview");
    return warehouseId ? (
      <WarehouseDetail
        detail={getWarehousePreviewDetail(warehouseId)}
        preview
      />
    ) : (
      <WarehousesView warehouses={warehousePreviewRecords} preview />
    );
  }

  return warehouseId ? <WarehouseDetail /> : <WarehousesView />;
}
