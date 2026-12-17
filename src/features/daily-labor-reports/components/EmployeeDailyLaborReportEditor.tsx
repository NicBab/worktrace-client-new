"use client";

import { FileText } from "lucide-react";
import { Metric } from "@/components/ui/ReportEditorUI";
import { FieldReportForm } from "@/components/forms/FieldReportForm";
import type {
  FieldReportDefinition,
  FieldReportEditorProps,
  ReportRows,
} from "@/features/reports/field-report.types";
import { laborFields, laborSections, weather } from "../dlr-editor.config";

function LaborSummary({ rows }: { rows: ReportRows }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      <Metric
        label="Total Labor Hours"
        value={(rows["Labor Entries"] || []).reduce(
          (s, r) =>
            s +
            (Number(r["Regular hours"]) || 0) +
            (Number(r["Overtime hours"]) || 0),
          0,
        )}
      />
      <Metric
        label="Headcount"
        value={
          new Set(
            (rows["Labor Entries"] || []).map((r) => r.Worker).filter(Boolean),
          ).size
        }
      />
      <Metric label="Materials" value={rows.Materials?.length || 0} />
      <Metric label="Equipment" value={rows.Equipment?.length || 0} />
    </div>
  );
}

const definition: FieldReportDefinition = {
  icon: FileText,
  title: (report) =>
    report?.number
      ? report.number + " — Daily Labor Report"
      : "Daily Labor Report",
  primaryTitle: "Work Performed",
  primaryFields: laborFields,
  widePrimaryFields: 2,
  sections: laborSections,
  description: true,
  weatherFields: weather,
  Summary: LaborSummary,
};

export function EmployeeDailyLaborReportEditor(props: FieldReportEditorProps) {
  return <FieldReportForm {...props} definition={definition} />;
}
