"use client";
import { Plus, X } from "lucide-react";
import { formatCurrency } from "@/lib/format-currency";
import {
  field,
  outline,
  nonnegative,
  reportTotals,
  type DlrDetail,
  type DlrEmployee,
} from "../dlr.types";
import { DlrSection } from "./DlrSection";

export function DlrLabor({
  detail,
  employees,
  editable,
  onChange,
}: {
  detail: DlrDetail;
  employees: readonly DlrEmployee[];
  editable: boolean;
  onChange: (detail: DlrDetail) => void;
}) {
  const totals = reportTotals(detail, employees);
  const available = employees.filter(
    (employee) =>
      !detail.labor.some((entry) => entry.employeeId === employee.id),
  );
  return (
    <>
      <DlrSection
        title="Labor Entries"
        subtitle={
          detail.labor.length + " entry(s) · " + totals.hours + " total hours"
        }
      >
        {detail.labor.length === 0 && (
          <p className="text-xs text-muted-foreground">No labor entries yet.</p>
        )}
        {detail.labor.map((entry) => {
          const employee = employees.find((e) => e.id === entry.employeeId);
          return (
            <div
              key={entry.employeeId}
              className="flex flex-wrap items-center gap-2"
            >
              {editable ? (
                <>
                  <select
                    aria-label="Crew member"
                    value={entry.employeeId}
                    className={field + " flex-1 min-w-40"}
                    onChange={(e) => {
                      const perDiemDays = { ...detail.perDiemDays };
                      delete perDiemDays[entry.employeeId];
                      onChange({
                        ...detail,
                        perDiemDays,
                        labor: detail.labor.map((row) =>
                          row.employeeId === entry.employeeId
                            ? { ...row, employeeId: e.target.value }
                            : row,
                        ),
                      });
                    }}
                  >
                    {employees
                      .filter(
                        (e) =>
                          e.id === entry.employeeId ||
                          available.some((a) => a.id === e.id),
                      )
                      .map((e) => (
                        <option key={e.id} value={e.id}>
                          {e.name}
                        </option>
                      ))}
                  </select>
                  <label className="flex items-center gap-2 text-xs text-muted-foreground">
                    Hours
                    <input
                      type="number"
                      min={0}
                      step="0.25"
                      value={entry.hours}
                      className={field + " max-w-28"}
                      onChange={(e) =>
                        onChange({
                          ...detail,
                          labor: detail.labor.map((row) =>
                            row.employeeId === entry.employeeId
                              ? {
                                  ...row,
                                  hours: nonnegative(e.target.valueAsNumber),
                                }
                              : row,
                          ),
                        })
                      }
                    />
                  </label>
                  <button
                    type="button"
                    className={outline}
                    aria-label={"Remove " + (employee?.name ?? "crew member")}
                    onClick={() => {
                      const perDiemDays = { ...detail.perDiemDays };
                      delete perDiemDays[entry.employeeId];
                      onChange({
                        ...detail,
                        perDiemDays,
                        labor: detail.labor.filter(
                          (row) => row.employeeId !== entry.employeeId,
                        ),
                      });
                    }}
                  >
                    <X className="size-4" />
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-1 text-sm">
                    {employee?.name ?? "Crew member"}
                  </span>
                  <span className="text-sm">{entry.hours} hrs</span>
                </>
              )}
            </div>
          );
        })}
        {editable && (
          <button
            type="button"
            className={outline}
            disabled={!available.length}
            title={
              !available.length
                ? "No additional employee records available"
                : undefined
            }
            onClick={() => {
              const employee = available[0];
              if (employee)
                onChange({
                  ...detail,
                  labor: [
                    ...detail.labor,
                    { employeeId: employee.id, hours: 0 },
                  ],
                });
            }}
          >
            <Plus className="size-4" /> Add Labor Entries
          </button>
        )}
      </DlrSection>
      <DlrSection
        title="Job Codes"
        subtitle="Each crew member’s job code and rate, from their employee record."
        action={
          <span className="text-sm font-medium">
            {formatCurrency(totals.labor)}
          </span>
        }
      >
        {detail.labor.length ? (
          <div className="divide-y divide-border">
            {detail.labor.map((entry) => {
              const employee = employees.find((e) => e.id === entry.employeeId);
              return (
                <div
                  className="flex flex-wrap justify-between gap-2 py-2 text-sm"
                  key={entry.employeeId}
                >
                  <span>
                    {employee?.name ?? "Crew member"}{" "}
                    <span className="text-xs text-muted-foreground">
                      {employee?.jobCode ?? "—"}
                    </span>
                  </span>
                  <span>
                    {formatCurrency(employee?.rate)}/hr · {entry.hours} hrs ·{" "}
                    {formatCurrency(entry.hours * (employee?.rate ?? 0))}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground">
            Add labor entries to see the crew&apos;s job codes.
          </p>
        )}
        <p className="border-t border-border pt-3 text-xs text-muted-foreground">
          Job codes and rates are set by each employee in their profile → My
          settings.
        </p>
      </DlrSection>
    </>
  );
}
