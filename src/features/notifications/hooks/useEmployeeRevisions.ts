import type { EmployeeRevision } from "@/features/notifications/notification.types";
// UI foundation only. Replace with authenticated, employee-scoped query during integration.
const unavailable: readonly EmployeeRevision[] = [];
export function useEmployeeRevisions(): readonly EmployeeRevision[] {
  return unavailable;
}
