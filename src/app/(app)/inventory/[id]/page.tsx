import { InventoryWorkspace } from "@/features/inventory/components/InventoryWorkspace";

export default async function InventoryItemPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <InventoryWorkspace itemId={id} />;
}
