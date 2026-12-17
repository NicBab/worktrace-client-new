import type { ComponentType } from "react";
import type { LucideIcon } from "lucide-react";
import type { EmployeeReport } from "./report.types";

export type ReportRows = Record<string, Record<string, string>[]>;

export type FieldReportEditorProps = {
  report?: EmployeeReport;
  onBack: () => void;
  onDelete?: (id: string) => Promise<void>;
};

type FieldReportSection = {
  name: string;
  singular: string;
  empty: string;
  countLabel: string;
  fields: readonly string[];
};

export type FieldReportDefinition = {
  icon: LucideIcon;
  title: (report?: EmployeeReport) => string;
  primaryTitle: string;
  primaryFields: readonly string[];
  widePrimaryFields?: number;
  initialValues?: (report?: EmployeeReport) => Record<string, string>;
  sections: readonly FieldReportSection[];
  description?: boolean;
  weatherFields?: readonly string[];
  Summary?: ComponentType<{ rows: ReportRows }>;
};
