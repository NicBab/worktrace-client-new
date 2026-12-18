import { AssetsWorkspace } from "@/features/assets/components/AssetsWorkspace";

export default async function AssetPage({
  params,
}: {
  params: Promise<{ id: string; }>;
}) {
  const { id } = await params;
  return <AssetsWorkspace assetId={id} />;
}
