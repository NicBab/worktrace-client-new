"use client";

import {
  ArrowDown,
  ArrowLeft,
  CheckCircle2,
  ChevronRight,
  CircleAlert,
  Clock,
  Download,
  Eye,
  FileText,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { dateKey } from "@/lib/date";
import { useState } from "react";
import { useAppSelector } from "@/store/hooks";
import { selectActiveOrganizationId } from "@/store/slices/workspaceSlice";
import { authApi } from "@/store/api/authApi";
import {
  isPendingReportReview,
  previewReportReview,
} from "@/features/reports/report-review";
import {
  field,
  outline,
  panel,
  primary,
  type LaborReport,
  type DlrEmployee,
  type ReportJob,
} from "../dlr.types";
import { ReportPicker } from "./ReportPicker";
import { ReportDetail } from "./ReportDetail";

const filterNames = [
  "Employee",
  "Job #",
  "Customer",
  "Project",
  "Report Type",
  "Status",
];
const statuses = [
  "Draft",
  "Crew Complete",
  "Awaiting Supervisor Review",
  "Approved",
  "Awaiting Customer Signature",
  "Customer Signed",
  "Submitted",
  "Returned for Correction",
];

type Preview = {
  reports: LaborReport[];
  jobs: ReportJob[];
  employees: DlrEmployee[];
};
export function DailyLaborReportsView({ preview }: { preview?: Preview } = {}) {
  const organizationId = useAppSelector(selectActiveOrganizationId);
  const locationId = useAppSelector(
    (state) => state.workspace.activeLocationId,
  );
  return organizationId ? (
    <Workspace
      key={JSON.stringify([organizationId, locationId])}
      preview={preview}
      organizationId={organizationId}
    />
  ) : (
    <p>Select an organization.</p>
  );
}

function Workspace({
  organizationId,
  preview,
}: {
  organizationId: string;
  preview?: Preview;
}) {
  const router = useRouter();
  const session = authApi.endpoints.currentUser.useQuery("office");
  const role = session.currentData?.memberships.find(
    (membership) => membership.organizationId === organizationId,
  )?.role;
  const canManage =
    role !== undefined && ["OWNER", "ADMIN", "MANAGER"].includes(role);
  const canReview = canManage && !session.isError;
  const reviewer = session.currentData?.user;
  // Organization-scoped API adapters will supply these collections in the backend batch.
  const [reports, setReports] = useState<LaborReport[]>(preview?.reports ?? []);
  const jobs: ReportJob[] = preview?.jobs ?? [];
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState("Date");
  const [descending, setDescending] = useState(true);
  const [picker, setPicker] = useState(false);
  const [selected, setSelected] = useState<LaborReport | null>(null);
  const today = dateKey(new Date());
  const values = (report: LaborReport): Record<string, string> => ({
    Employee: report.employee,
    "Job #": report.job.number,
    Customer: report.job.customer,
    Project: report.job.kind === "Project" ? report.job.name : "",
    "Report Type": report.job.kind,
    Status: report.status,
  });
  const visible = reports
    .filter(
      (report) =>
        `${report.number} ${report.employee} ${report.job.number} ${report.job.name} ${report.job.customer}`
          .toLowerCase()
          .includes(search.toLowerCase()) &&
        Object.entries(filters).every(
          ([key, value]) => !value || values(report)[key] === value,
        ) &&
        (!from || report.date >= from) &&
        (!to || report.date <= to),
    )
    .sort(
      (a, b) =>
        (descending ? -1 : 1) *
        (sort === "Hours"
          ? a.hours - b.hours
          : sort === "Report #"
            ? a.number.localeCompare(b.number)
            : a.date.localeCompare(b.date)),
    );
  const metrics = [
    {
      label: "DLRs Today",
      value: reports.filter((report) => report.date === today).length,
      icon: Clock,
      tone: "text-primary",
    },
    {
      label: "Awaiting Review",
      value: reports.filter((report) => isPendingReportReview(report.status))
        .length,
      icon: CircleAlert,
      tone: "text-amber-400",
    },
    {
      label: "Awaiting Signature",
      value: reports.filter((report) => report.status === statuses[4]).length,
      icon: CircleAlert,
      tone: "text-amber-400",
    },
    {
      label: "Total Labor Hours",
      value: reports.reduce((sum, report) => sum + report.hours, 0),
      icon: CheckCircle2,
      tone: "text-emerald-400",
    },
  ];
  if (selected)
    return (
      <ReportDetail
        key={selected.id}
        report={selected}
        canReview={canReview}
        onReview={
          preview && canReview && reviewer
            ? (decision, comments) => {
                const update = previewReportReview(
                  selected,
                  decision,
                  comments,
                  [reviewer.firstName, reviewer.lastName]
                    .filter(Boolean)
                    .join(" ") || reviewer.email,
                );
                if (!update) return;
                const next = { ...selected, ...update };
                setReports((previous) =>
                  previous.map((row) => (row.id === next.id ? next : row)),
                );
                setSelected(next);
              }
            : undefined
        }
        employees={preview?.employees}
        onUpdate={
          preview && canManage
            ? (next) => {
                setReports((previous) =>
                  previous.map((row) => (row.id === next.id ? next : row)),
                );
                setSelected(next);
              }
            : undefined
        }
        onDelete={
          preview && canManage
            ? () => {
                setReports((previous) =>
                  previous.filter((row) => row.id !== selected.id),
                );
                setSelected(null);
              }
            : undefined
        }
        onBack={() => setSelected(null)}
      />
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
            Back / Daily Labor Reports
          </button>
          <h1 className="flex items-center gap-2 text-xl font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
              <FileText className="size-4" />
            </span>
            Daily Labor Reports
          </h1>
          <p className="text-sm text-muted-foreground">
            Field reporting with labor, materials, equipment, signatures, and
            PDF delivery.
          </p>
        </div>
        <div className="flex gap-2">
          <button
            className={outline}
            disabled
            title="Export integration pending"
          >
            <Download className="size-4" />
            Export
          </button>
          {canManage && (
            <button className={primary} onClick={() => setPicker(true)}>
              <Plus className="size-4" />
              New Labor Report
            </button>
          )}
        </div>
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
        <div className="flex flex-wrap items-center gap-2">
          <label className="relative min-w-48 flex-1">
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <input
              className={`${field} pl-9`}
              placeholder="Search reports by employee, job #, customer, project..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </label>
          <span className="text-xs text-muted-foreground">Sort</span>
          <select
            aria-label="Sort"
            className={field}
            style={{
              width: "100px",
              minWidth: "100px",
              flexShrink: 0,
            }}
            value={sort}
            onChange={(event) => setSort(event.target.value)}
          >
            {["Date", "Report #", "Hours"].map((value) => (
              <option key={value}>{value}</option>
            ))}
          </select>
          <button
            aria-label="Reverse sort"
            className={outline}
            onClick={() => setDescending(!descending)}
          >
            <ArrowDown className={`size-4 ${descending ? "" : "rotate-180"}`} />
          </button>
          <button
            className={outline}
            disabled
            title="Export integration pending"
          >
            <Download className="size-4" />
            Export
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
          {filterNames.map((name) => (
            <select
              key={name}
              aria-label={name}
              className={field}
              value={filters[name] ?? ""}
              onChange={(event) =>
                setFilters((previous) => ({
                  ...previous,
                  [name]: event.target.value,
                }))
              }
            >
              <option value="">{name}</option>
              {(name === "Status"
                ? statuses
                : name === "Report Type"
                  ? ["Work Order", "Project"]
                  : [
                      ...new Set(
                        reports
                          .map((report) => values(report)[name])
                          .filter(Boolean),
                      ),
                    ]
              ).map((value) => (
                <option key={value}>{value}</option>
              ))}
            </select>
          ))}
        </div>
        <div
          className="flex flex-wrap items-center gap-2"
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: "8px",
          }}
        >
          <input
            aria-label="From date"
            type="date"
            className={field}
            style={{
              width: "132px",
              minWidth: 0,
              flexShrink: 0,
            }}
            value={from}
            onChange={(event) => setFrom(event.target.value)}
          />

          <span className="text-xs text-muted-foreground">to</span>

          <input
            aria-label="To date"
            type="date"
            className={field}
            style={{
              width: "132px",
              minWidth: 0,
              flexShrink: 0,
            }}
            value={to}
            onChange={(event) => setTo(event.target.value)}
          />

          <button
            className="flex items-center gap-2 text-xs text-muted-foreground"
            style={{ marginLeft: "auto" }}
            onClick={() => {
              setSearch("");
              setFilters({});
              setFrom("");
              setTo("");
            }}
          >
            <X className="size-4" />
            Clear Filters
          </button>
        </div>
      </section>
      <section className={panel}>
        <header className="border-b border-border p-4">
          <h2 className="text-sm font-medium">Report Queue</h2>
          <p className="text-xs text-muted-foreground">
            {visible.length} of {reports.length} report(s)
          </p>
        </header>
        {visible.map((report) => (
          <div
            key={report.id}
            className="flex items-center gap-3 border-b border-border p-4 last:border-0"
          >
            <button
              className="min-w-0 flex-1 text-left"
              onClick={() => setSelected(report)}
            >
              <p className="flex flex-wrap items-center gap-2 font-mono text-xs text-primary">
                {report.number}
                <span className="rounded-md bg-muted px-2 py-1 font-sans text-muted-foreground">
                  • {report.status}
                </span>
              </p>
              <p className="mt-1 text-sm">
                {report.job.number} · {report.job.customer}
              </p>
              <p className="text-xs text-muted-foreground">
                {report.job.site} · {report.date} · {report.employee}
              </p>
            </button>
            <div className="text-right text-sm">
              {report.hours} hrs
              <p className="text-xs text-muted-foreground">
                {report.crew} crew
              </p>
            </div>
            <button
              aria-label="Open report"
              onClick={() => setSelected(report)}
            >
              <ChevronRight className="size-4 text-muted-foreground" />
            </button>
            <button
              aria-label="View report"
              onClick={() => setSelected(report)}
            >
              <Eye className="size-4 text-muted-foreground" />
            </button>
            <button disabled aria-label="Download report">
              <Download className="size-4 text-muted-foreground" />
            </button>
          </div>
        ))}
        {!visible.length && (
          <div className="flex flex-col items-center gap-2 py-14 text-center">
            <FileText className="size-6 text-muted-foreground" />
            <p className="text-sm">No reports found</p>
            <p className="text-xs text-muted-foreground">
              Try adjusting your filters or create a new report.
            </p>
          </div>
        )}
      </section>
      {picker && canManage && (
        <ReportPicker
          jobs={jobs}
          onClose={() => setPicker(false)}
          onSelect={(job) => {
            const report: LaborReport = {
              id: crypto.randomUUID(),
              number: preview
                ? "DLR-PREVIEW-" + crypto.randomUUID().slice(0, 8).toUpperCase()
                : "Draft",
              job,
              date: today,
              employee: preview ? "Preview user" : "",
              status: "Draft",
              hours: 0,
              crew: 0,
            };
            setReports((previous) => [report, ...previous]);
            setSelected(report);
            setPicker(false);
          }}
        />
      )}
    </div>
  );
}
