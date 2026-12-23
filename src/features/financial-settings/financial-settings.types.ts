import type { OrganizationNumberingRecord } from "@/features/document-numbering/document-numbering.types";

export type NumberValue = number | "";
export interface GeneralSettings {
  currency: string;
  fiscalYearStartMonth: NumberValue;
  billingMethod: string;
  taxBehavior: string;
  estimateExpiration: NumberValue;
  marginThreshold: NumberValue;
}
export interface BillingDefaults {
  requireSignedDlr: boolean;
  requireCustomerPo: boolean;
  combineDlrsByWorkOrder: boolean;
  autoEmailApprovedInvoice: boolean;
  displayLaborDetail: boolean;
  displayEmployeeNames: boolean;
  attachDlrPdf: boolean;
  attachJsaPdf: boolean;
  laborRounding: NumberValue;
  minimumBillable: NumberValue;
}
export interface ApprovalRules {
  estimateThreshold: NumberValue;
  invoiceDiscountThreshold: NumberValue;
  creditMemoThreshold: NumberValue;
}
export interface CatalogRow {
  id: string;
  code: string;
  name: string;
}
export interface CostCode extends CatalogRow {
  category: string;
  amount: number;
  billable: boolean;
}
export interface TaxCategory extends CatalogRow {
  rate: number;
}
export interface LaborClass extends CatalogRow {
  description: string;
}
export interface PaymentTerm extends CatalogRow {
  dueDays: number;
  discountPercent: number;
  isDefault: boolean;
}
export interface FinancialSettingsPreview {
  general: GeneralSettings;
  billing: BillingDefaults;
  approvals: ApprovalRules;
  numbering: readonly OrganizationNumberingRecord[];
  paymentTerms: readonly PaymentTerm[];
  costCodes: readonly CostCode[];
  taxCategories: readonly TaxCategory[];
  laborClasses: readonly LaborClass[];
}
export type FinancialSettingsTab =
  | "general"
  | "numbering"
  | "billing"
  | "approvals"
  | "payment-terms"
  | "cost-codes"
  | "tax"
  | "labor";
