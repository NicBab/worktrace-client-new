import type { OrganizationNumberingRecord } from "@/features/document-numbering/document-numbering.types";

export interface CompanyGeneralSettings {
  companyName: string;
  industry: string;
  phone: string;
  email: string;
  website: string;
  address: string;
}
export interface RegionalSettings {
  timeZone: string;
  currency: string;
  dateFormat: string;
  timeFormat: string;
  measurement: string;
}
export interface OperationalSettings {
  workdayStart: string;
  workdayEnd: string;
  requireCustomerSignature: boolean;
  requireSupervisorApproval: boolean;
}
export interface BrandingSettings {
  logo: string;
  accentColor: string;
}
export interface NotificationSettings {
  email: boolean;
}
export type PlanKey = "starter" | "business" | "pro" | "enterprise";
export interface SubscriptionPreview {
  plan: PlanKey;
  activeUsers: number;
}
export interface CompanySettingsPreview {
  general: CompanyGeneralSettings;
  regional: RegionalSettings;
  operational: OperationalSettings;
  branding: BrandingSettings;
  notifications: NotificationSettings;
  numbering: readonly OrganizationNumberingRecord[];
  subscription: SubscriptionPreview;
}
export type CompanySettingsTab =
  | "general"
  | "regional"
  | "branding"
  | "operational"
  | "numbering"
  | "subscription"
  | "notifications";
