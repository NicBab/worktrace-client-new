"use client";

import {
  ArrowDown,
  ArrowLeft,
  AlertTriangle,
  ChevronRight,
  Clock,
  Download,
  Eye,
  FileCheck,
  Plus,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { useRouter } from "next/navigation";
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
  type SafetyReport,
  type SafetyJob,
} from "../safety.types";
import { SafetyBadge } from "./SafetyBadge";
import { SafetyReportPicker } from "./SafetyReportPicker";
import { SafetyDetail } from "./SafetyDetail";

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
  "In Progress",
  "Awaiting Supervisor Review",
  "Approved",
  "Rejected",
  "Revision Requested",
  "Submitted",
  "Returned for Correction",
];

type Preview = { reports: SafetyReport[]; jobs: SafetyJob[] };
export function SafetyView({ preview }: { preview?: Preview } = {}) {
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
  // UI foundation: replace these collections with scoped API adapters in the backend batch.
  const [reports, setReports] = useState<SafetyReport[]>(
    preview?.reports ?? [],
  );
  const jobs: SafetyJob[] = preview?.jobs ?? [];
  const [search, setSearch] = useState("");
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState("Date");
  const [descending, setDescending] = useState(true);
  const [picker, setPicker] = useState(false);
  const [selected, setSelected] = useState<SafetyReport | null>(null);
  const today = new Date().toLocaleDateString("en-CA");
  const values = (r: SafetyReport): Record<string, string> => ({
    Employee: r.employee,
    "Job #": r.job.number,
    Customer: r.job.customer,
    Project: r.job.kind === "Project" ? r.job.name : "",
    "Report Type": r.version > 1 ? "Revision" : "Original",
    Status: r.status,
  });
  const visible = reports
    .filter(
      (r) =>
        `${r.number} ${r.employee} ${r.job.number} ${r.job.name} ${r.job.customer} ${r.description}`
          .toLowerCase()
          .includes(search.toLowerCase()) &&
        Object.entries(filters).every(
          ([key, value]) => !value || values(r)[key] === value,
        ) &&
        (!from || r.date >= from) &&
        (!to || r.date <= to),
    )
    .sort(
      (a, b) =>
        (descending ? -1 : 1) *
        (sort === "Report #"
          ? a.number.localeCompare(b.number)
          : a.date.localeCompare(b.date)),
    );
  const metrics = [
    {
      label: "JSAs Today",
      value: reports.filter((r) => r.date === today).length,
      icon: Clock,
      tone: "text-primary",
    },
    {
      label: "Awaiting Review",
      value: reports.filter((r) => isPendingReportReview(r.status)).length,
      icon: FileCheck,
      tone: "text-amber-400",
    },
    {
      label: "High / Critical Risk",
      value: reports.filter(
        (r) => r.critical || /high|critical/i.test(r.risk ?? ""),
      ).length,
      icon: AlertTriangle,
      tone: "text-orange-400",
    },
    {
      label: "Approved",
      value: reports.filter((r) => r.status === "Approved").length,
      icon: ShieldCheck,
      tone: "text-emerald-400",
    },
  ];
  if (selected)
    return (
      <SafetyDetail
        key={selected.id}
        report={selected}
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
        canManage={canReview}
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
            Back / Safety
          </button>
          <h1 className="flex items-center gap-2 text-xl font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
              <ShieldCheck className="size-4" />
            </span>
            Safety
          </h1>
          <p className="text-sm text-muted-foreground">
            Job Safety Analysis, hazard tracking, and safety compliance.
          </p>
        </div>
        <div className="flex gap-2">
          <button className={outline} disabled>
            <Download className="size-4" />
            Export
          </button>
          {canManage && (
            <button className={primary} onClick={() => setPicker(true)}>
              <Plus className="size-4" />
              New Safety Report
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
            style={{ flex: "1 1 240px", minWidth: 0 }}
          >
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <input
              className={`${field} pl-9`}
              placeholder="Search reports by employee, job #, customer, project..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </label>
          <span className="text-xs text-muted-foreground">Sort</span>
          <select
            aria-label="Sort"
            className={field}
            style={{ width: 100, minWidth: 100, flexShrink: 0 }}
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            {["Date", "Report #"].map((v) => (
              <option key={v}>{v}</option>
            ))}
          </select>
          <button
            aria-label="Reverse sort"
            className={outline}
            onClick={() => setDescending(!descending)}
          >
            <ArrowDown className={`size-4 ${descending ? "" : "rotate-180"}`} />
          </button>
          <button className={outline} disabled>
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
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, [name]: e.target.value }))
              }
            >
              <option value="">{name}</option>
              {(name === "Status"
                ? statuses
                : name === "Report Type"
                  ? ["Original", "Revision"]
                  : [
                      ...new Set(
                        reports.map((r) => values(r)[name]).filter(Boolean),
                      ),
                    ]
              ).map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          ))}
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 8,
          }}
        >
          <input
            aria-label="From date"
            type="date"
            className={field}
            style={{ width: 132, minWidth: 0, flexShrink: 0 }}
            value={from}
            onChange={(e) => setFrom(e.target.value)}
          />
          <span className="text-xs text-muted-foreground">to</span>
          <input
            aria-label="To date"
            type="date"
            className={field}
            style={{ width: 132, minWidth: 0, flexShrink: 0 }}
            value={to}
            onChange={(e) => setTo(e.target.value)}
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
          <h2 className="text-sm font-medium">JSA Queue</h2>
          <p className="text-xs text-muted-foreground">
            {visible.length} of {reports.length} JSA(s)
          </p>
        </header>
        {visible.map((r) => (
          <div
            key={r.id}
            className="flex items-center gap-3 border-b border-border p-4 last:border-0"
          >
            <button
              className="min-w-0 flex-1 text-left"
              onClick={() => setSelected(r)}
            >
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-primary">
                {r.number}
                <SafetyBadge value={r.status} />
                {r.critical && <SafetyBadge value="Critical" />}
              </div>
              <p className="mt-1 text-sm">{r.description}</p>
              <p className="text-xs text-muted-foreground">
                {r.job.number} · {r.job.customer} · {r.job.site} · {r.date}
              </p>
            </button>
            {r.risk && <SafetyBadge value={r.risk} />}
            <button aria-label="Open report" onClick={() => setSelected(r)}>
              <ChevronRight className="size-4 text-muted-foreground" />
            </button>
            <button aria-label="View report" onClick={() => setSelected(r)}>
              <Eye className="size-4 text-muted-foreground" />
            </button>
            <button disabled aria-label="Download report">
              <Download className="size-4 text-muted-foreground" />
            </button>
          </div>
        ))}
        {!visible.length && (
          <div className="flex flex-col items-center gap-2 py-14 text-center">
            <ShieldCheck className="size-6 text-muted-foreground" />
            <p className="text-sm">No safety reports found</p>
            <p className="text-xs text-muted-foreground">
              Try adjusting your filters or create a new report.
            </p>
          </div>
        )}
      </section>
      {picker && canManage && (
        <SafetyReportPicker
          jobs={jobs}
          onClose={() => setPicker(false)}
          onSelect={() => setPicker(false)}
        />
      )}
    </div>
  );
}
