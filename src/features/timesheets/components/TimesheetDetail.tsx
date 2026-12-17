import { Fragment } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Download,
  RotateCcw,
} from "lucide-react";
import {
  amount,
  hourFields,
  outline,
  paid,
  panel,
  totals,
  type Timesheet,
  type Hours,
} from "../timesheet.types";
import { TimesheetBadge } from "./TimesheetBadge";
function HourCells({ hours }: { hours: Hours }) {
  return (
    <>
      {hourFields.map(([key]) => (
        <td key={key} className="px-3 py-2 text-right">
          {hours[key] ? amount(hours[key]) : "—"}
        </td>
      ))}
      <td className="px-3 py-2 text-right">{amount(paid(hours))}</td>
    </>
  );
}
export function TimesheetDetail({
  sheet,
  onBack,
}: {
  sheet: Timesheet;
  onBack: () => void;
}) {
  const sum = totals(sheet.entries);
  const dates = [...new Set(sheet.entries.map((entry) => entry.date))].sort();
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Back / Timesheets / {sheet.number}
          </button>
          <h1 className="flex items-center gap-2 text-xl font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
              <Clock className="size-4" />
            </span>
            {sheet.number}
          </h1>
          <p className="text-sm text-muted-foreground">
            {sheet.employee} · {sheet.period}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button disabled className={outline}>
            <Download className="size-4" />
            Export
          </button>
          <TimesheetBadge status={sheet.status} />
        </div>
      </header>
      <section
        className={`${panel} grid grid-cols-2 gap-4 p-4 md:grid-cols-3 xl:grid-cols-6`}
      >
        {[
          ["Employee", sheet.employee],
          ["Role", sheet.role],
          ["Pay period", sheet.period],
          ["Submitted", sheet.submitted],
          ["Approved by", sheet.approvedBy],
          ["Approved on", sheet.approvedOn],
        ].map(([label, value]) => (
          <div key={label} className="min-w-0">
            <p className="text-xs uppercase text-muted-foreground">{label}</p>
            <p className="mt-1 break-words text-sm">{value || "—"}</p>
          </div>
        ))}
      </section>
      <section className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-5">
        {hourFields.map(([key, label]) => (
          <div key={key} className={`${panel} p-3`}>
            <p className="text-xs uppercase text-muted-foreground">{label}</p>
            <p className="mt-1 text-lg font-semibold">{sum[key].toFixed(1)}</p>
          </div>
        ))}
        <div className={`${panel} border-primary/30 p-3 text-primary`}>
          <p className="text-xs uppercase">Paid hours</p>
          <p className="mt-1 text-lg font-semibold">{paid(sum).toFixed(1)}</p>
        </div>
      </section>
      <section className={`${panel} overflow-hidden`}>
        <div className="border-b border-border p-4">
          <h2 className="text-sm font-medium">Daily entries</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            Totals calculate automatically per day and for the week.
          </p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-xs">
            <thead className="text-muted-foreground">
              <tr>
                {[
                  "DATE",
                  "JOB",
                  ...hourFields.map(([, , short]) => short),
                  "PAID",
                  "NOTES",
                ].map((label, index) => (
                  <th
                    key={label}
                    className={`px-3 py-3 font-medium ${index >= 2 && index <= 9 ? "text-right" : "text-left"}`}
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {dates.map((date) => {
                const entries = sheet.entries.filter(
                  (entry) => entry.date === date,
                );
                return (
                  <Fragment key={date}>
                    {entries.map((entry) => (
                      <tr key={entry.id} className="border-t border-border">
                        <td className="px-3 py-2 text-muted-foreground">
                          {date}
                        </td>
                        <td className="px-3 py-2">
                          {entry.job}
                          <p className="text-muted-foreground">
                            {entry.customer}
                          </p>
                        </td>
                        <HourCells hours={entry} />
                        <td className="px-3 py-2">{entry.notes || "—"}</td>
                      </tr>
                    ))}
                    <tr className="border-t border-border bg-muted/20">
                      <td
                        colSpan={2}
                        className="px-3 py-2 text-muted-foreground"
                      >
                        Daily total
                      </td>
                      <HourCells hours={totals(entries)} />
                      <td />
                    </tr>
                  </Fragment>
                );
              })}
              <tr className="border-t border-border font-semibold">
                <td colSpan={2} className="px-3 py-2">
                  Week total
                </td>
                <HourCells hours={sum} />
                <td />
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className={panel}>
          <h2 className="border-b border-border p-4 text-sm font-medium">
            Review
          </h2>
          <div className="space-y-3 p-4">
            <label className="block text-xs uppercase text-muted-foreground">
              Review comments
              <textarea
                disabled
                className="mt-2 block w-full rounded-md border border-border bg-background p-3 text-sm normal-case"
                rows={3}
                placeholder="Notes for the employee — required when returning for correction"
              />
            </label>
            <div className="flex flex-wrap justify-end gap-2">
              <button disabled className={outline}>
                <RotateCcw className="size-4" />
                Return for correction
              </button>
              <button
                disabled
                className={`${outline} bg-primary text-primary-foreground`}
              >
                <CheckCircle2 className="size-4" />
                Approve timesheet
              </button>
            </div>
          </div>
        </section>
        <section className={panel}>
          <h2 className="border-b border-border p-4 text-sm font-medium">
            Approval history
          </h2>
          <div className="space-y-3 p-4">
            {sheet.history.map((item) => (
              <div key={item.id} className="flex gap-3 text-sm">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                <div>
                  {item.action}{" "}
                  <span className="text-muted-foreground">· {item.actor}</span>
                  <p className="text-xs text-muted-foreground">{item.date}</p>
                  <p className="text-xs">{item.notes}</p>
                </div>
              </div>
            ))}
            {!sheet.history.length && (
              <p className="text-sm text-muted-foreground">
                No approval history.
              </p>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
