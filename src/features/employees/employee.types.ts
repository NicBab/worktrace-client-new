import type { MembershipRole } from "@/features/auth/auth.types";
export type ManageableRole = Exclude<MembershipRole, "OWNER">;
export type MemberStatus = "ACTIVE" | "SUSPENDED" | "REMOVED";
export interface EmployeeRecord {
  id: string;
  userId: string;
  role: MembershipRole;
  status: MemberStatus;
  joinedAt: string | null;
  user: { firstName: string; lastName: string; email: string; phone?: string | null };
}
export interface Employee extends EmployeeRecord {
  canManage: boolean;
}
export interface EmployeeList {
  members: Employee[];
  allowedRoles: ManageableRole[];
}
export type EmployeeChange =
  | { role: ManageableRole }
  | { status: MemberStatus };
export interface InvitationRecord {
  id: string;
  organizationId: string;
  email: string;
  role: ManageableRole;
  status: "PENDING" | "EXPIRED" | "ACCEPTED" | "REVOKED";
  expiresAt: string;
  createdAt: string;
}
export interface Invitation extends InvitationRecord {
  canManage: boolean;
}
export interface InvitationList {
  invitations: Invitation[];
  page: number;
}
