export type PayrollPreset = "this_week" | "last_week" | "this_month" | "custom";

export interface PayrollDateRange {
  from: string;
  to: string;
}
