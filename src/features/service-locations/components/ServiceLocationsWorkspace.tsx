import { ServiceLocationsView } from "./ServiceLocationsView";

export async function ServiceLocationsWorkspace() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_LOCATIONS_PREVIEW === "true"
  ) {
    const { serviceLocationsPreview } =
      await import("@/fixtures/service-locations-preview");
    return <ServiceLocationsView previewData={serviceLocationsPreview} />;
  }
  return <ServiceLocationsView />;
}
