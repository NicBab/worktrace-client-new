"use client";

import { compactField } from "@/components/ui/WorkspaceTable";
import type { PayrollPreset } from "@/features/payroll/payroll.types";
import { usePayrollPeriod } from "@/features/payroll/hooks/usePayrollPeriod";
import { LaborHistory } from "./LaborHistory";
import { PaySummaryCards } from "./PaySummaryCards";

const presets: readonly { id: PayrollPreset; label: string }[] = [
  { id: "this_week", label: "This week" },
  { id: "last_week", label: "Last week" },
  { id: "this_month", label: "This month" },
  { id: "custom", label: "Custom" },
];

export function EmployeePay() {
  const { preset, range, selectPreset, setDate } = usePayrollPeriod();
  return (
    <div className="min-w-0 space-y-4">
      <header>
        <h1 className="text-xl font-semibold">Time &amp; Pay</h1>
        <p className="mt-0.5 text-sm text-muted-foreground">
          Your hours, overtime, reimbursements, and earnings.
        </p>
      </header>
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Pay reporting period"
      >
        {presets.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={preset === id}
            onClick={() => selectPreset(id)}
            className={`h-8 shrink-0 rounded-lg border px-3 text-xs transition-colors wt-focus-ring ${preset === id ? "border-primary/40 bg-primary/10 font-medium text-primary" : "border-border text-muted-foreground hover:bg-accent/50"}`}
          >
            {label}
          </button>
        ))}
        {preset === "custom" && (
          <div
            className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1.5"
            style={{
              display: "grid",
              gridTemplateColumns: "minmax(0,1fr) auto minmax(0,1fr)",
              gap: 6,
              width: "min(100%, 310px)",
            }}
          >
            <input
              aria-label="From date"
              type="date"
              value={range.from}
              onChange={(event) => setDate("from", event.target.value)}
              className={`${compactField} h-8! w-full min-w-0 px-2.5 text-xs!`}
              style={{ width: "100%", minWidth: 0 }}
            />
            <span className="text-xs text-muted-foreground">to</span>
            <input
              aria-label="To date"
              type="date"
              value={range.to}
              onChange={(event) => setDate("to", event.target.value)}
              className={`${compactField} h-8! w-full min-w-0 px-2.5 text-xs!`}
              style={{ width: "100%", minWidth: 0 }}
            />
          </div>
        )}
      </div>
      <PaySummaryCards />
      <LaborHistory range={range} />
    </div>
  );
}
