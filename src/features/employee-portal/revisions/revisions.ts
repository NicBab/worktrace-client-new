export type EmployeeRevision = { id: string; number: string; type: "Daily Labor Report" | "Safety Report" | "Timesheet"; reason: string; updatedAt: string; href: string };
// UI foundation only. Replace with authenticated, employee-scoped query during integration.
const unavailable: readonly EmployeeRevision[] = [];
export function useEmployeeRevisions(): readonly EmployeeRevision[] { return unavailable; }
export function revisionAge(value: string): string {
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 60000));
  if (!Number.isFinite(minutes)) return "—";
  return minutes < 1 ? "Just now" : minutes < 60 ? `${minutes}m ago` : minutes < 1440 ? `${Math.floor(minutes / 60)}h ago` : `${Math.floor(minutes / 1440)}d ago`;
}
