import { WarehousesWorkspace } from "@/features/warehouses/components/WarehousesWorkspace";

export default async function WarehousePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <WarehousesWorkspace warehouseId={id} />;
}
