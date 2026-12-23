"use client";
import { Calculator } from "lucide-react";
import { formatCurrency as money } from "@/lib/format-currency";
import {
  field,
  nonnegative,
  reportTotals,
  type DlrDetail,
  type DlrEmployee,
} from "../dlr.types";
import { DlrSection } from "./DlrSection";

export function DlrMileage({
  detail,
  employees,
  editable,
  onChange,
}: CostProps) {
  const totals = reportTotals(detail, employees);
  return (
    <DlrSection
      title="Miles Traveled"
      subtitle="Mileage is paid at the technician’s per-mile rate."
      action={
        <span className="text-sm font-medium">{money(totals.mileage)}</span>
      }
    >
      <div className="grid max-w-lg grid-cols-2 gap-3">
        {(
          [
            { key: "miles", label: "Miles" },
            { key: "mileageRate", label: "Rate per mile" },
          ] as const
        ).map(({ key, label }) => (
          <label key={key} className="space-y-1 text-xs">
            <span>{label}</span>
            <input
              type="number"
              min={0}
              step="0.01"
              readOnly={!editable}
              className={field}
              value={detail[key]}
              onChange={(e) =>
                onChange({
                  ...detail,
                  [key]: nonnegative(e.target.valueAsNumber),
                })
              }
            />
          </label>
        ))}
      </div>
    </DlrSection>
  );
}
type CostProps = {
  detail: DlrDetail;
  employees: readonly DlrEmployee[];
  editable: boolean;
  onChange: (detail: DlrDetail) => void;
};
export function DlrPerDiem({
  detail,
  employees,
  editable,
  onChange,
}: CostProps) {
  const totals = reportTotals(detail, employees);
  return (
    <DlrSection
      title="Per Diem"
      subtitle="Days on site for each employee — the daily rate comes from their pay settings."
      action={
        <span className="text-sm font-medium">{money(totals.perDiem)}</span>
      }
    >
      {detail.labor.length === 0 && (
        <p className="text-xs text-muted-foreground">
          Add labor entries to list the employees on this report.
        </p>
      )}
      {detail.labor.map((entry) => {
        const employee = employees.find((e) => e.id === entry.employeeId);
        const days = detail.perDiemDays[entry.employeeId] ?? 0;
        return (
          <div
            key={entry.employeeId}
            className="flex flex-wrap items-center gap-3 text-sm"
          >
            <span className="flex-1">{employee?.name ?? "Crew member"}</span>
            <span className="text-xs text-muted-foreground">
              {money(employee?.perDiemRate)}/day
            </span>
            <label className="flex items-center gap-2 text-xs">
              Days
              <input
                type="number"
                min={0}
                step="0.5"
                className={field + " max-w-24"}
                readOnly={!editable}
                value={days}
                onChange={(e) =>
                  onChange({
                    ...detail,
                    perDiemDays: {
                      ...detail.perDiemDays,
                      [entry.employeeId]: nonnegative(e.target.valueAsNumber),
                    },
                  })
                }
              />
            </label>
            <span>{money(days * (employee?.perDiemRate ?? 0))}</span>
          </div>
        );
      })}
    </DlrSection>
  );
}
export function DlrAccounting({
  detail,
  employees,
}: Pick<CostProps, "detail" | "employees">) {
  const t = reportTotals(detail, employees);
  const groups = [
    [
      [
        "Labor (job codes) " + t.hours + " hrs · " + t.headcount + " crew",
        money(t.labor),
      ],
      ["Mileage " + detail.miles + " mi", money(t.mileage)],
      ["Per diem " + t.days + " day(s)", money(t.perDiem)],
      ["Expenses " + detail.expenses.length + " item(s)", money(t.expenses)],
    ],
    [
      ["Materials logged", detail.materials.length],
      ["Equipment logged", detail.equipment.length],
      ["Delay time minutes", t.delay],
    ],
  ];
  return (
    <DlrSection
      title="Accounting Totals"
      subtitle="Quick reference for payroll and job costing."
      action={<Calculator className="size-4 text-muted-foreground" />}
    >
      <div className="grid gap-5 md:grid-cols-2">
        {groups.map((rows, index) => (
          <div key={index} className="space-y-3">
            {rows.map(([label, value]) => (
              <div key={label} className="flex justify-between gap-2 text-xs">
                <span className="text-muted-foreground">{label}</span>
                <span>{value}</span>
              </div>
            ))}
            {index === 1 && (
              <div className="flex justify-between border-t border-border pt-3 text-sm font-semibold">
                <span>Report total</span>
                <span>{money(t.total)}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </DlrSection>
  );
}
