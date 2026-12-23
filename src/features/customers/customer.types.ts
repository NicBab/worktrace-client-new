export type CustomerRole = "ADMIN" | "FIELD_MANAGER" | "VIEWER";
export interface CustomerInput {
  name: string;
  email?: string | null;
  phone?: string | null;
  legalName?: string | null;
  customerNumber?: string | null;
  industry?: string | null;
  website?: string | null;
  billingEmail?: string | null;
  dispatchEmail?: string | null;
  addressLine1?: string | null;
  addressLine2?: string | null;
  city?: string | null;
  stateRegion?: string | null;
  postalCode?: string | null;
  country?: string | null;
  preferredServiceWindow?: string | null;
  operationalInstructions?: string | null;
  siteAccessNotes?: string | null;
  safetyRequirementsSummary?: string | null;
  customerTypeName?:
    | "Commercial"
    | "Industrial"
    | "Government"
    | "Municipality"
    | "Utility"
    | "Contractor"
    | "Residential"
    | "Internal";
  status?: "prospect" | "active" | "on_hold" | "inactive";
  defaultPriority?: "low" | "normal" | "high" | "urgent" | "emergency";
  purchaseOrderRequired?: boolean;
  customerSignatureRequired?: boolean;
}
export interface Customer extends CustomerInput {
  id: string;
  organizationId: string;
  updatedAt: string;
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

export type CustomerPreviewDetail = {
  sites: string[];
  projects: string[];
  activeProjectCount: number;
  orders: string[];
  reports: string[];
  safety: string[];
};
export type CustomerPreview = {
  customers: Customer[];
  details: Record<string, CustomerPreviewDetail>;
};
