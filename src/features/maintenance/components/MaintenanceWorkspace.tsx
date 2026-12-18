import { MaintenanceView } from "./MaintenanceView";

export async function MaintenanceWorkspace() {
  // Preview data must never become a production fallback.
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_MAINTENANCE_PREVIEW === "true"
  ) {
    const { maintenanceSchedules, completedMaintenanceRecords } =
      await import("@/fixtures/maintenance-preview");

    return (
      <MaintenanceView
        schedules={maintenanceSchedules}
        records={completedMaintenanceRecords}
        preview
      />
    );
  }

  return <MaintenanceView />;
}
