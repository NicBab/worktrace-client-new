"use client";

import { ShieldCheck } from "lucide-react";
import { FieldReportForm } from "@/components/forms/FieldReportForm";
import type {
  FieldReportDefinition,
  FieldReportEditorProps,
} from "@/features/reports/field-report.types";
import { safetyFields, safetySections } from "../safety-editor.config";

const definition: FieldReportDefinition = {
  icon: ShieldCheck,
  title: (report) => report?.jobName || "Safety Report",
  primaryTitle: "Job Information",
  primaryFields: safetyFields,
  sections: safetySections,
  initialValues: (report) => ({
    "Job Description": report?.jobName ?? "",
    "Scope of Work": report?.jobName ?? "",
  }),
};

export function EmployeeSafetyReportEditor(props: FieldReportEditorProps) {
  return <FieldReportForm {...props} definition={definition} />;
}
