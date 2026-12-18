"use client";
import { useState } from "react";
import { ChevronRight } from "lucide-react";
import { DataTable, compactField } from "@/components/ui/WorkspaceTable";
import { RecordEmpty } from "@/components/ui/RecordPanel";
import { ReportStatus } from "./CustomerReportStatus";
import type { CustomerReport } from "../customer-reports.types";
export function CustomerReportList({
  items,
  kind,
  onOpen,
}: {
  items?: readonly CustomerReport[];
  kind: "labor" | "safety";
  onOpen: (id: string) => void;
}) {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [employee, setEmployee] = useState("");
  const [job, setJob] = useState("");
  const [project, setProject] = useState("");
  const [approval, setApproval] = useState("");
  const filtered = (items ?? []).filter(
    (r) =>
      (!from || r.workDateISO >= from) &&
      (!to || r.workDateISO <= to) &&
      (!employee || r.employee === employee) &&
      (!job || r.jobNumber === job) &&
      (!project || r.project === project) &&
      (!approval || r.approval === approval),
  );
  const filters = [
    {
      label: "Employee",
      all: "All employees",
      value: employee,
      set: setEmployee,
      values: items?.map((r) => r.employee),
    },
    {
      label: "Job number",
      all: "All jobs",
      value: job,
      set: setJob,
      values: items?.map((r) => r.jobNumber),
    },
    {
      label: "Project",
      all: "All projects",
      value: project,
      set: setProject,
      values: items?.map((r) => r.project),
    },
    {
      label: "Approval status",
      all: "All statuses",
      value: approval,
      set: setApproval,
      values: items?.map((r) => r.approval),
    },
  ];
  if (items?.length === 0)
    return (
      <RecordEmpty
        message={
          kind === "labor"
            ? "No daily labor reports yet"
            : "No job safety reports yet"
        }
        detail="Reports submitted for your work orders and projects will appear here for review and signature."
      />
    );
  return (
    <section className="wt-surface overflow-hidden">
      <header className="border-b border-border px-4 py-3 text-sm font-medium">
        {items ? `${filtered.length} of ${items.length}` : "—"} reports
      </header>
      <div className="grid grid-cols-2 gap-2 border-b border-border p-3 md:grid-cols-3 xl:grid-cols-6">
        <label className="min-w-0 text-xs text-muted-foreground">
          From
          <input
            aria-label="From"
            type="date"
            value={from}
            max={to || undefined}
            disabled={!items}
            onChange={(e) => setFrom(e.target.value)}
            className={
              compactField + " mt-1 block w-full min-w-0 text-foreground"
            }
          />
        </label>
        <label className="min-w-0 text-xs text-muted-foreground">
          To
          <input
            aria-label="To"
            type="date"
            value={to}
            min={from || undefined}
            disabled={!items}
            onChange={(e) => setTo(e.target.value)}
            className={
              compactField + " mt-1 block w-full min-w-0 text-foreground"
            }
          />
        </label>
        {filters.map((f) => (
          <label
            key={f.label}
            className="min-w-0 text-xs text-muted-foreground"
          >
            {f.label}
            <select
              value={f.value}
              disabled={!items}
              onChange={(e) => f.set(e.target.value)}
              className={
                compactField + " mt-1 block w-full min-w-0 text-foreground"
              }
            >
              <option value="">{f.all}</option>
              {Array.from(
                new Set(f.values?.filter((v): v is string => !!v)),
              ).map((v) => (
                <option key={v}>{v}</option>
              ))}
            </select>
          </label>
        ))}
      </div>
      <DataTable
        data={filtered}
        columns={[
          {
            key: "report",
            header: "Report",
            render: (r) => (
              <button
                type="button"
                className="max-w-60 text-left hover:underline wt-focus-ring"
                onClick={() => onOpen(r.id)}
              >
                <span className="block font-mono text-xs text-primary">
                  {r.number}
                </span>
                <span className="block truncate text-xs text-muted-foreground">
                  {r.title}
                </span>
              </button>
            ),
          },
          {
            key: "job",
            header: "Job / Project",
            render: (r) => (
              <>
                <p>{r.jobNumber ?? "—"}</p>
                <p className="text-xs text-muted-foreground">{r.project}</p>
              </>
            ),
          },
          { key: "date", header: "Work date", render: (r) => r.workDate },
          {
            key: "employee",
            header: "Employee",
            render: (r) => r.employee ?? "—",
          },
          {
            key: "approval",
            header: "Approval",
            render: (r) => (
              <div className="flex flex-col items-start gap-1">
                <ReportStatus value={r.approval} />
                <ReportStatus value={r.status} />
              </div>
            ),
          },
          {
            key: "open",
            header: "",
            render: (r) => (
              <button
                aria-label={`Open ${r.number}`}
                type="button"
                className="text-muted-foreground hover:text-primary wt-focus-ring"
                onClick={() => onOpen(r.id)}
              >
                <ChevronRight className="size-4" />
              </button>
            ),
          },
        ]}
        empty={
          <RecordEmpty
            message={
              items
                ? "No matching reports"
                : "Report data is not connected yet."
            }
          />
        }
      />
    </section>
  );
}
