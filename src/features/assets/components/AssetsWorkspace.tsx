import { AssetDetail } from "./AssetDetail";
import { AssetsView } from "./AssetsView";

export async function AssetsWorkspace({ assetId }: { assetId?: string; }) {
  // Fixture records must never enter a production bundle or data fallback.
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_ASSETS_PREVIEW === "true"
  ) {
    const { assetsPreview, assetsPreviewBookValue, getAssetPreviewDetail } =
      await import("@/fixtures/assets-preview");

    return assetId ? (
      <AssetDetail detail={getAssetPreviewDetail(assetId)} preview />
    ) : (
      <AssetsView assets={assetsPreview} previewBookValue={assetsPreviewBookValue} preview />
    );
  }

  return assetId ? <AssetDetail /> : <AssetsView />;
}
