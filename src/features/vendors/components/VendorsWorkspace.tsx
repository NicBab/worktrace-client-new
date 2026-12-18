import { VendorsView } from "./VendorsView";

export async function VendorsWorkspace() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_VENDORS_PREVIEW === "true"
  ) {
    const { vendorPreviewRecords } = await import("@/fixtures/vendors-preview");
    return <VendorsView vendors={vendorPreviewRecords} preview />;
  }

  return <VendorsView />;
}
