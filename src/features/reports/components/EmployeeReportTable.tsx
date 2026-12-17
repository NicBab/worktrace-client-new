"use client";
import { useState } from "react";
import { ArrowUpDown, ChevronLeft, ChevronRight, Search } from "lucide-react";
import type {
  EmployeeReport,
  ReportKind,
} from "@/features/reports/report.types";
const field = "h-9 rounded-lg border border-border bg-background px-3 text-sm";
const statuses = [
  "Draft",
  "Crew Complete",
  "Awaiting Supervisor Review",
  "Submitted",
  "Approved",
  "Rejected",
  "Returned for Correction",
];
function Status({ value }: { value: string }) {
  const tone =
    value === "Approved"
      ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-500"
      : value === "Returned for Correction" || value === "Rejected"
        ? "border-orange-500/25 bg-orange-500/10 text-orange-500"
        : value === "Awaiting Supervisor Review"
          ? "border-amber-500/25 bg-amber-500/10 text-amber-500"
          : value === "Crew Complete"
            ? "border-primary/25 bg-primary/10 text-primary"
            : "border-border text-muted-foreground";
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs ${tone}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {value}
    </span>
  );
}
export function EmployeeReportTable({
  kind,
  records,
  connected,
  onOpen,
}: {
  kind: ReportKind;
  records: readonly EmployeeReport[];
  connected: boolean;
  onOpen: (id: string) => void;
}) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<{
    key: "number" | "workDate";
    asc: boolean;
  }>({ key: "workDate", asc: false });
  const times = kind === "timesheets";
  const columns = times
    ? ["Timesheet", "Week", "Hours", "Status"]
    : [
        "Report",
        "Job",
        "Work date",
        kind === "dlr" ? "Hours" : "Risk",
        "Status",
      ];
  const filtered = records
    .filter(
      (r) =>
        (!search ||
          `${r.number} ${r.job ?? ""} ${r.customer ?? ""}`
            .toLowerCase()
            .includes(search.toLowerCase())) &&
        (!status || r.status === status) &&
        (!from || r.workDate.slice(0, 10) >= from) &&
        (!to || r.workDate.slice(0, 10) <= to),
    )
    .sort(
      (a, b) => a[sort.key].localeCompare(b[sort.key]) * (sort.asc ? 1 : -1),
    );
  const pages = Math.max(1, Math.ceil(filtered.length / 20));
  const current = Math.min(page, pages);
  function changeSort(key: "number" | "workDate") {
    setSort((s) => ({ key, asc: s.key === key ? !s.asc : true }));
    setPage(1);
  }
  return (
    <div className="space-y-3">
      {times && (
        <header>
          <h2 className="text-base font-semibold">My timesheets</h2>
          <p className="text-sm text-muted-foreground">
            Weekly hours submitted for payroll approval.
          </p>
        </header>
      )}
      <div className="wt-surface overflow-hidden">
        {!times && (
          <div className="flex flex-wrap items-center gap-2 border-b border-border p-3">
            <label
              className="flex h-9 min-w-0 flex-1 items-center gap-2 rounded-lg border border-border px-3"
              style={{ flexBasis: 220 }}
            >
              <Search className="size-4 shrink-0 text-muted-foreground" />
              <input
                aria-label="Search reports"
                placeholder="Search report #, job, customer..."
                className="w-full min-w-0 bg-transparent text-sm outline-none"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
              />
            </label>
            <select
              aria-label="Status"
              className={`${field} w-44`}
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
            >
              <option value="">All statuses</option>
              {statuses.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <input
              aria-label="From date"
              type="date"
              className={field}
              value={from}
              onChange={(e) => {
                setFrom(e.target.value);
                setPage(1);
              }}
            />
            <span className="text-xs text-muted-foreground">to</span>
            <input
              aria-label="To date"
              type="date"
              className={field}
              value={to}
              onChange={(e) => {
                setTo(e.target.value);
                setPage(1);
              }}
            />
          </div>
        )}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm" style={{ minWidth: 540 }}>
            <thead className="border-b border-border">
              <tr>
                {columns.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className="whitespace-nowrap px-3 py-2 font-normal text-muted-foreground"
                  >
                    {!times && (i === 0 || i === 2) ? (
                      <button
                        type="button"
                        className="inline-flex items-center gap-1"
                        onClick={() =>
                          changeSort(i === 0 ? "number" : "workDate")
                        }
                      >
                        {c}
                        <ArrowUpDown className="size-3" />
                      </button>
                    ) : (
                      c
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.slice((current - 1) * 20, current * 20).map((r) => (
                <tr
                  key={r.id}
                  className="cursor-pointer border-b border-border last:border-0 hover:bg-accent/40"
                  onClick={() => onOpen(r.id)}
                >
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      className="font-mono text-primary hover:underline"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpen(r.id);
                      }}
                    >
                      {r.number}
                    </button>
                    {times && r.correctionReason && (
                      <p
                        className="max-w-xs truncate text-xs text-amber-500"
                        title={r.correctionReason}
                      >
                        {r.correctionReason}
                      </p>
                    )}
                  </td>
                  {times ? (
                    <td className="px-3 py-3 text-muted-foreground">
                      {r.weekLabel ?? "—"}
                    </td>
                  ) : (
                    <>
                      <td className="px-3 py-3">
                        {r.job ?? "—"}
                        <p className="text-xs text-muted-foreground">
                          {r.customer}
                        </p>
                      </td>
                      <td className="px-3 py-3 text-muted-foreground">
                        {r.workDate}
                      </td>
                    </>
                  )}
                  <td className="px-3 py-3">
                    {kind === "safety"
                      ? (r.risk ?? "—")
                      : (r.hours?.toFixed(1) ?? "—")}
                  </td>
                  <td className="px-3 py-3">
                    <Status value={r.status} />
                  </td>
                </tr>
              ))}
              {!filtered.length && (
                <tr>
                  <td
                    colSpan={columns.length}
                    className="px-4 py-12 text-center text-muted-foreground"
                  >
                    {!connected
                      ? "Report data is not connected yet."
                      : records.length
                        ? "No matching reports."
                        : times
                          ? "No timesheets yet."
                          : kind === "dlr"
                            ? "No daily labor reports yet."
                            : "No safety reports yet."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {!times && filtered.length > 0 && (
          <footer className="flex items-center justify-between border-t border-border px-3 py-2 text-xs text-muted-foreground">
            <span>
              Page {current} of {pages} · {filtered.length}{" "}
              {filtered.length === 1 ? "record" : "records"}
            </span>
            <div className="flex gap-1">
              <button
                aria-label="Previous page"
                disabled={current === 1}
                onClick={() => setPage(current - 1)}
                className="rounded-lg border border-border p-2 disabled:opacity-40"
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                aria-label="Next page"
                disabled={current === pages}
                onClick={() => setPage(current + 1)}
                className="rounded-lg border border-border p-2 disabled:opacity-40"
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}
