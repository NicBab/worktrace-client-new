export type Portal = "office" | "employee" | "customer";
export type MembershipRole =
  | "OWNER"
  | "ADMIN"
  | "MANAGER"
  | "ACCOUNTING"
  | "SUPERVISOR"
  | "EMPLOYEE"
  | "VIEWER";
export interface Membership {
  id: string;
  organizationId: string;
  role: MembershipRole;
  organization: { name: string };
}
export interface AuthenticationResult {
  user: { id: string; email: string; firstName: string; lastName: string };
  allowedPortals: Portal[];
  portal: Portal;
  redirectUrl: string;
  memberships: Membership[];
  customerMemberships: {
    id: string;
    customerId: string;
    role: "ADMIN" | "FIELD_MANAGER" | "VIEWER";
    customer: { name: string; organizationId: string };
  }[];
}
export interface LoginInput {
  email: string;
  password: string;
  portal: Portal | "auto";
  invitation?: boolean;
}

export interface RegisterInput {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  organization: { name: string };
}
export interface EmailInput {
  email: string;
}
export interface VerifyEmailInput extends EmailInput {
  token: string;
}
export interface ResetPasswordInput {
  token: string;
  password: string;
  confirmPassword: string;
}

export type MfaPurpose = "ENROLLMENT" | "SIGN_IN";
export interface MfaChallenge { mfaRequired: true; purpose: MfaPurpose; portal: Portal; expiresAt: string }
export interface MfaEnrollment { uri: string; enrollmentExpiresAt: string }
export type MfaResult = AuthenticationResult & { recoveryCodes?: string[] };
