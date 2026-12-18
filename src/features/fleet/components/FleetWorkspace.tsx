import { FleetView } from "./FleetView";

export async function FleetWorkspace() {
  // Reference records are development-only and never a production fallback.
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FLEET_PREVIEW === "true"
  ) {
    const { fleetPreviewRecords } = await import("@/fixtures/fleet-preview");
    return <FleetView vehicles={fleetPreviewRecords} preview />;
  }

  return <FleetView />;
}
