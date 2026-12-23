export interface ExpenseJobOption {
  id: string;
  number: string;
  title: string;
  customer: string;
  status: string;
}

export const expenseCategories = [
  "Fuel",
  "Materials",
  "Tools",
  "Meals",
  "Lodging",
  "Travel",
  "Other",
] as const;

export type ExpenseCategory = (typeof expenseCategories)[number];
export type ExpenseStatus = "Draft" | "Submitted" | "Approved" | "Rejected";
export type ExpenseTab = "all" | "pending" | "approved";
export type ExpenseReviewDecision = "approve" | "reject";

export interface ExpenseDraft {
  job: ExpenseJobOption;
  amount: number;
  expenseDate: string;
  category: ExpenseCategory;
  receipt: File;
  description: string;
}

export interface ExpenseRecord {
  id: string;
  number?: string;
  amount: number;
  category: ExpenseCategory | "Permit" | "Per Diem";
  status: ExpenseStatus;
  memberName: string;
  expenseDate: string;
  customerName: string;
  description?: string;
  jobNumber?: string;
  jobTitle?: string;
  projectName?: string;
  vendorName?: string;
  taxAmount?: number;
  currency: string;
  paymentMethod?: string;
  billableStatus?: string;
  customerPrice?: number;
  markupPercent?: number;
  costCodeName?: string;
  approvedByName?: string;
  approvedAt?: string;
  rejectedByName?: string;
  rejectedAt?: string;
  rejectionReason?: string;
  billingStatus?: string;
  notes?: string;
  createdDate?: string;
  receipt?: File;
}

export interface ExpenseWorkspaceData {
  records: readonly ExpenseRecord[];
  jobs: readonly ExpenseJobOption[];
}
