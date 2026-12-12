import type { MembershipRole } from "@/features/auth/auth.types";
export const roleLabels: Record<MembershipRole, string> = {
  OWNER: "Owner",
  ADMIN: "Administrator",
  MANAGER: "Project Manager",
  ACCOUNTING: "Accounting",
  SUPERVISOR: "Supervisor",
  EMPLOYEE: "Employee",
  VIEWER: "Viewer",
};
export const fieldClass = "rounded-lg border bg-background px-3 py-2 text-sm";
export function employeeError(error: unknown): string {
  if (typeof error === "object" && error !== null) {
    if (
      "data" in error &&
      typeof error.data === "object" &&
      error.data !== null &&
      "message" in error.data &&
      typeof error.data.message === "string"
    )
      return error.data.message;
    if ("status" in error && error.status === 403)
      return "You do not have permission for this action.";
  }
  return "Request failed. Refresh the list before retrying.";
}
