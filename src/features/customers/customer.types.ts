export type CustomerRole = "ADMIN" | "FIELD_MANAGER" | "VIEWER";
export interface CustomerInput {
  name: string;
  email?: string;
  phone?: string;
}
export interface Customer {
  id: string;
  organizationId: string;
  name: string;
  email: string | null;
  phone: string | null;
}
export interface CustomerList {
  customers: Customer[];
  page: number;
}
export interface CustomerInvite {
  id: string;
  email: string;
  role: CustomerRole;
  status: string;
  expiresAt: string;
  canManage: boolean;
}
export interface CustomerMember {
  id: string;
  role: CustomerRole;
  status: string;
  canManage: boolean;
  user: { firstName: string; lastName: string; email: string };
}
export interface CustomerMembers {
  members: CustomerMember[];
  allowedRoles: CustomerRole[];
}
