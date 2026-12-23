"use client";
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  CircleAlert,
  Clock,
  Download,
  FileText,
  Search,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useAppSelector } from "@/store/hooks";
import { selectActiveOrganizationId } from "@/store/slices/workspaceSlice";
import {
  amount,
  field,
  outline,
  paid,
  panel,
  totals,
  type Timesheet,
} from "../timesheet.types";
import { TimesheetBadge } from "./TimesheetBadge";
import { TimesheetDetail } from "./TimesheetDetail";
const names = [
  "Employee",
  "Customer",
  "Project",
  "Job #",
  "Pay period",
  "Approval status",
];
const statuses = ["Draft", "Submitted", "Approved", "Returned for Correction"];
const pageSize = 20;
function values(sheet: Timesheet, name: string): string[] {
  switch (name) {
    case "Employee":
      return [sheet.employee];
    case "Customer":
      return sheet.entries.map((entry) => entry.customer);
    case "Project":
      return sheet.entries.map((entry) => entry.project);
    case "Job #":
      return sheet.entries.map((entry) => entry.job);
    case "Pay period":
      return [sheet.period];
    case "Approval status":
      return [sheet.status];
    default:
      return [];
  }
}
type Preview = Timesheet[];
export function TimesheetQueue({ preview }: { preview?: Preview } = {}) {
  const organizationId = useAppSelector(selectActiveOrganizationId);
  const locationId = useAppSelector(
    (state) => state.workspace.activeLocationId,
  );
  return organizationId ? (
    <Workspace
      key={JSON.stringify([organizationId, locationId])}
      preview={preview}
    />
  ) : (
    <p>Select an organization.</p>
  );
}
function Workspace({ preview }: { preview?: Preview }) {
  const router = useRouter();
  // Replace with the organization/location-scoped API query in the functional batch.
  const [sheets] = useState<Timesheet[]>(preview ?? []);
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState("Week");
  const [descending, setDescending] = useState(true);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Timesheet | null>(null);
  const approved = sheets.filter((sheet) => sheet.status === "Approved");
  const metrics = [
    {
      label: "Awaiting Approval",
      value: sheets.filter((sheet) => sheet.status === "Submitted").length,
      icon: CircleAlert,
      tone: "text-amber-400",
    },
    {
      label: "Returned",
      value: sheets.filter(
        (sheet) => sheet.status === "Returned for Correction",
      ).length,
      icon: FileText,
      tone: "text-orange-400",
    },
    {
      label: "Approved",
      value: approved.length,
      icon: CheckCircle2,
      tone: "text-emerald-400",
    },
    {
      label: "Approved Hours",
      value: amount(
        approved.reduce((sum, sheet) => sum + paid(totals(sheet.entries)), 0),
      ),
      icon: Clock,
      tone: "text-primary",
    },
  ];
  const visible = sheets
    .filter(
      (sheet) =>
        [sheet.number, ...names.flatMap((name) => values(sheet, name))]
          .join(" ")
          .toLowerCase()
          .includes(search.toLowerCase()) &&
        Object.entries(filters).every(
          ([name, value]) => !value || values(sheet, name).includes(value),
        ) &&
        (!from || sheet.end >= from) &&
        (!to || sheet.start <= to),
    )
    .sort(
      (a, b) =>
        (descending ? -1 : 1) *
        (sort === "Employee"
          ? a.employee.localeCompare(b.employee)
          : sort === "Hours"
            ? paid(totals(a.entries)) - paid(totals(b.entries))
            : a.start.localeCompare(b.start)),
    );
  const pages = Math.max(1, Math.ceil(visible.length / pageSize));
  const current = Math.min(page, pages);
  if (selected)
    return (
      <TimesheetDetail sheet={selected} onBack={() => setSelected(null)} />
    );
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Back / Timesheets
          </button>
          <h1 className="flex items-center gap-2 text-xl font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
              <Clock className="size-4" />
            </span>
            Timesheets
          </h1>
          <p className="text-sm text-muted-foreground">
            Weekly employee timesheets — review, approve, and export hours for
            payroll and job costing.
          </p>
        </div>
        <button disabled className={outline} title="Export integration pending">
          <Download className="size-4" />
          Export
        </button>
      </header>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {metrics.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className={`${panel} p-4`}>
            <div className="flex justify-between text-xs text-muted-foreground">
              {label}
              <Icon className={`size-4 ${tone}`} />
            </div>
            <p className="mt-1 text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <section className={`${panel} p-3`} style={{ display: "grid", gap: 10 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 8,
          }}
        >
          <label
            className="relative"
            style={{ flex: "1 1 220px", minWidth: 0 }}
          >
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <input
              aria-label="Search timesheets"
              className={`${field} pl-9`}
              placeholder="Search by employee, timesheet #, job #, customer..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </label>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              flexWrap: "wrap",
            }}
          >
            <span className="text-xs text-muted-foreground">Sort</span>
            <select
              aria-label="Sort"
              className={field}
              style={{ width: 100, flex: "0 0 100px" }}
              value={sort}
              onChange={(event) => {
                setSort(event.target.value);
                setPage(1);
              }}
            >
              {["Week", "Employee", "Hours"].map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
            <button
              className={outline}
              aria-label="Sort direction"
              onClick={() => {
                setDescending(!descending);
                setPage(1);
              }}
            >
              {descending ? (
                <ArrowDown className="size-4" />
              ) : (
                <ArrowUp className="size-4" />
              )}
            </button>
            <button disabled className={outline}>
              <Download className="size-4" />
              Export
            </button>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
          {names.map((name) => (
            <select
              key={name}
              aria-label={name}
              className={field}
              value={filters[name] || ""}
              onChange={(event) => {
                setFilters({ ...filters, [name]: event.target.value });
                setPage(1);
              }}
            >
              <option value="">{name}</option>
              {(name === "Approval status"
                ? statuses
                : [...new Set(sheets.flatMap((sheet) => values(sheet, name)))]
                    .filter(Boolean)
                    .sort()
              ).map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          ))}
        </div>
        <div
          className="text-xs text-muted-foreground"
          style={{
            display: "flex",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          <input
            type="date"
            aria-label="From date"
            className={field}
            style={{ width: 132, flex: "0 0 132px" }}
            value={from}
            onChange={(event) => {
              setFrom(event.target.value);
              setPage(1);
            }}
          />
          to
          <input
            type="date"
            aria-label="To date"
            className={field}
            style={{ width: 132, flex: "0 0 132px" }}
            value={to}
            onChange={(event) => {
              setTo(event.target.value);
              setPage(1);
            }}
          />
          <button
            className="ml-auto inline-flex items-center gap-2"
            onClick={() => {
              setSearch("");
              setFilters({});
              setFrom("");
              setTo("");
              setPage(1);
            }}
          >
            <X className="size-4" />
            Clear Filters
          </button>
        </div>
      </section>
      <section className={`${panel} overflow-hidden`}>
        <div className="border-b border-border p-4">
          <h2 className="text-sm font-medium">Timesheet Queue</h2>
          <p className="mt-1 text-xs text-muted-foreground">
            {visible.length} of {sheets.length} timesheet(s)
          </p>
        </div>
        {visible
          .slice((current - 1) * pageSize, current * pageSize)
          .map((sheet) => {
            const sum = totals(sheet.entries);
            return (
              <button
                key={sheet.id}
                onClick={() => setSelected(sheet)}
                className="flex w-full items-center gap-3 border-b border-border p-4 text-left hover:bg-muted/30"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs text-primary">
                      {sheet.number}
                    </span>
                    <TimesheetBadge status={sheet.status} />
                  </div>
                  <p className="mt-1 text-sm">
                    {sheet.employee}{" "}
                    <span className="text-muted-foreground">
                      · {sheet.role}
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {[
                      sheet.period,
                      ...new Set(sheet.entries.map((entry) => entry.job)),
                      ...new Set(sheet.entries.map((entry) => entry.customer)),
                    ]
                      .filter(Boolean)
                      .join(" · ")}
                  </p>
                </div>
                <div className="shrink-0 text-right text-sm">
                  {amount(paid(sum))} hrs
                  <p className="text-xs text-muted-foreground">
                    {amount(sum.overtime)} OT
                  </p>
                </div>
                <ChevronRight className="size-4 shrink-0 text-muted-foreground" />
              </button>
            );
          })}
        {!visible.length && (
          <div className="flex flex-col items-center gap-2 py-14 text-center">
            <Clock className="size-6 text-muted-foreground" />
            <p className="text-sm">No timesheets found</p>
            <p className="text-xs text-muted-foreground">
              Timesheet records will appear when the module is connected.
            </p>
          </div>
        )}
        <footer className="flex items-center justify-between border-t border-border px-4 py-2 text-xs text-muted-foreground">
          <span>
            Page {current} of {pages} · {visible.length} records
          </span>
          <div className="flex gap-1">
            <button
              disabled={current <= 1}
              aria-label="Previous page"
              className="rounded-md border border-border p-1 disabled:opacity-40"
              onClick={() => setPage(current - 1)}
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              disabled={current >= pages}
              aria-label="Next page"
              className="rounded-md border border-border p-1 disabled:opacity-40"
              onClick={() => setPage(current + 1)}
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
}
