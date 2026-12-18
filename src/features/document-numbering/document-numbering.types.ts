export type EmployeeNumberingType =
  "dlr" | "jsa" | "timesheet" | "purchase_order" | "expense";
export interface NumberingConvention {
  template: string;
  prefix: string;
  typeCode: string;
  initials: string;
  suffix: string;
  startAt: number;
  next: number;
  digits: number;
  autoSequence: boolean;
  annualReset: boolean;
}
export interface NumberingPreview {
  useCompany: boolean;
  convention: NumberingConvention;
}
