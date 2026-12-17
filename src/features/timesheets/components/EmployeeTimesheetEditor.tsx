"use client";
import { useState } from "react";
import { ArrowLeft, Plus, Trash2, Save, Send, X } from "lucide-react";
import {
  field,
  outline,
  Field,
  Metric,
  Panel,
} from "@/components/ui/ReportEditorUI";
import { hourFields, totals, paid } from "@/lib/timesheet-hours";
import { weekStart, weekEnd } from "@/lib/date";
import type { Entry } from "@/features/timesheets/employee-timesheet.types";
import type { EmployeeReport } from "@/features/reports/report.types";
import { previewEnabled } from "@/config/report-preview";
import { previewTimesheetEntries } from "@/fixtures/report-preview";
const blank = (date: string): Entry => ({
  date,
  job: "",
  customer: "",
  notes: "",
  hours: Array(7).fill(0),
});
export function EmployeeTimesheetEditor({
  report,
  onBack,
}: {
  report?: EmployeeReport;
  onBack: () => void;
}) {
  const [start, setStart] = useState(
    report?.workDate.slice(0, 10) || weekStart(),
  );
  const [end, setEnd] = useState(weekEnd(start));
  const [entries, setEntries] = useState<Entry[]>(() =>
    previewEnabled && report?.id === "preview-ts-4"
      ? previewTimesheetEntries()
      : [blank(start)],
  );
  const [notes, setNotes] = useState("");
  const t = totals(entries);
  const returned = report?.status === "Returned for Correction";
  const locked =
    !!report &&
    !["Draft", "Returned for Correction", "Rejected"].includes(report.status);
  function update(i: number, patch: Partial<Entry>) {
    setEntries((es) => es.map((e, j) => (j === i ? { ...e, ...patch } : e)));
  }
  return (
    <div className="space-y-4">
      <header className="flex justify-between">
        <div>
          <h2 className="font-semibold">
            {report?.number || "New timesheet"}{" "}
            {report && (
              <span className="text-xs text-amber-500">{report.status}</span>
            )}
          </h2>
          <p className="text-sm text-muted-foreground">
            Weekly hours, overtime, travel, breaks, and PTO
          </p>
        </div>
        <button className={outline} onClick={onBack}>
          <ArrowLeft size={16} />
          Back
        </button>
      </header>
      {returned && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-400">
          Returned for correction: {report?.correctionReason} Update the entries
          and resubmit.
        </div>
      )}
      <fieldset disabled={locked} className="space-y-4">
        <div className="wt-surface grid gap-3 p-4 sm:grid-cols-4">
          <Field label="EMPLOYEE">
            <div className="text-sm">
              {previewEnabled ? "Tomás García" : "Current employee"}
            </div>
          </Field>
          <Field label="WEEK STARTING">
            <input
              className={field}
              type="date"
              value={start}
              onChange={(e) => {
                setStart(e.target.value);
                setEnd(weekEnd(e.target.value));
              }}
            />
          </Field>
          <Field label="WEEK ENDING">
            <input
              className={field}
              type="date"
              value={end}
              min={start}
              onChange={(e) => setEnd(e.target.value)}
            />
          </Field>
          <Field label="PAY PERIOD">
            <div className="text-sm">
              {start} – {end}
            </div>
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
          {hourFields.map((h, i) => (
            <Metric key={h} label={h} value={t[i].toFixed(1)} />
          ))}
          <Metric label="Paid hours" value={paid(t).toFixed(1)} accent />
        </div>
        {entries.map((e, i) => (
          <section
            key={i}
            className="space-y-3 rounded-xl border border-border p-3"
          >
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Entry {i + 1}</span>
              <button
                disabled={entries.length === 1}
                onClick={() => setEntries((es) => es.filter((_, j) => i !== j))}
              >
                <Trash2 className="inline size-3" /> Remove
              </button>
            </div>
            <div className="grid gap-2 sm:grid-cols-3">
              <Field label="Date">
                <input
                  type="date"
                  className={field}
                  value={e.date}
                  min={start}
                  max={end}
                  onChange={(v) => update(i, { date: v.target.value })}
                />
              </Field>
              <Field label="Job #">
                <input
                  className={field}
                  placeholder="WO or project #"
                  value={e.job}
                  onChange={(v) => update(i, { job: v.target.value })}
                />
              </Field>
              <Field label="Customer">
                <input
                  className={field}
                  placeholder="Customer"
                  value={e.customer}
                  onChange={(v) => update(i, { customer: v.target.value })}
                />
              </Field>
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-7">
              {["Reg", "OT", "DT", "Travel", "Break", "PTO", "Comm"].map(
                (h, j) => (
                  <Field key={h} label={h}>
                    <input
                      type="number"
                      min="0"
                      max="24"
                      step="0.25"
                      className={`${field} text-right`}
                      value={e.hours[j]}
                      onChange={(v) =>
                        update(i, {
                          hours: e.hours.map((n, k) =>
                            k === j
                              ? Math.max(
                                  0,
                                  Math.min(24, Number(v.target.value) || 0),
                                )
                              : n,
                          ),
                        })
                      }
                    />
                  </Field>
                ),
              )}
            </div>
            <Field label="Notes">
              <input
                className={field}
                placeholder="Work performed, cost code, or comments"
                value={e.notes}
                onChange={(v) => update(i, { notes: v.target.value })}
              />
            </Field>
          </section>
        ))}
        <button
          className={`${outline} w-full`}
          onClick={() => setEntries((es) => [...es, blank(start)])}
        >
          <Plus size={16} />
          Add entry
        </button>
        <Field label="NOTES FOR MANAGEMENT">
          <textarea
            className={field}
            rows={3}
            placeholder="Anything payroll should know about this week"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </Field>
      </fieldset>
      <div className="flex justify-end gap-2">
        <button className={outline} onClick={onBack}>
          <X size={16} />
          Cancel
        </button>
        <button disabled className={outline} title="Backend not connected">
          <Save size={16} />
          Save draft
        </button>
        <button
          disabled
          className="rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground opacity-50"
        >
          <Send className="mr-2 inline size-4" />
          {returned ? "Resubmit" : "Submit"} for approval
        </button>
      </div>
      <p className="text-right text-xs text-muted-foreground">
        Preview only — saving and submission require the report API.
      </p>
      {report && (
        <Panel title="Approval history">
          {previewEnabled && report.id === "preview-ts-4" ? (
            <div className="space-y-3 p-4 text-sm">
              {[
                ["Returned for correction", "Priya Nair", "Dec 8, 2026"],
                ["Submitted for approval", "Tomás García", "Dec 7, 2026"],
                ["Created", "Tomás García", "Dec 6, 2026"],
              ].map(([action, name, date], i) => (
                <div key={action}>
                  <span className="mr-2 text-primary">•</span>
                  {action} ·{" "}
                  <span className="text-muted-foreground">{name}</span>
                  <p className="ml-4 text-xs text-muted-foreground">{date}</p>
                  {i === 0 && (
                    <p className="ml-4 text-xs">{report.correctionReason}</p>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <p className="p-4 text-sm text-muted-foreground">
              Approval history is not connected.
            </p>
          )}
        </Panel>
      )}
    </div>
  );
}
