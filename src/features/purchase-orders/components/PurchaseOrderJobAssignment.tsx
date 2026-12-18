"use client";

import { useState } from "react";
import { Building2, ClipboardList, FolderKanban, Search, Check } from "lucide-react";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { PurchaseOrderAssignment, PurchaseOrderJobOption } from "../purchase-orders.types";

const modes = [
  { kind: "workOrder", label: "Work Order", icon: ClipboardList },
  { kind: "project", label: "Project", icon: FolderKanban },
  { kind: "general", label: "General expense", icon: Building2 },
] as const;

export function PurchaseOrderJobAssignment({ mode, jobId, jobs, onMode, onJob, disabled }: {
  mode: PurchaseOrderAssignment;
  jobId: string;
  jobs: readonly PurchaseOrderJobOption[];
  onMode: (mode: PurchaseOrderAssignment) => void;
  onJob: (id: string) => void;
  disabled: boolean;
}) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const filtered = jobs.filter((job) => job.kind === mode && [job.number, job.name, job.customer].some((value) => (value ?? "").toLowerCase().includes(query)));
  return (
    <section className="wt-surface">
      <header className="border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">Job / Cost Assignment</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">Every PO is costed to a job or to general overhead.</p>
      </header>
      <div className="space-y-3 p-4">
        <div className="grid gap-2 sm:grid-cols-3">
          {modes.map(({ kind, label, icon: Icon }) => (
            <button
              key={kind}
              type="button"
              disabled={disabled}
              aria-pressed={mode === kind}
              className={`flex items-center justify-center gap-2 rounded-lg border px-3 py-3 text-sm font-medium wt-focus-ring disabled:opacity-50 ${mode === kind ? "border-primary/40 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:bg-accent"}`}
              onClick={() => { onMode(kind); setSearch(""); }}
            >
              <Icon className="size-4" /> {label}
            </button>
          ))}
        </div>
        {mode === "general" ? <p className="rounded-lg border border-border p-3 text-sm text-muted-foreground">This PO will be assigned to general company overhead.</p> : (
          <>
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                aria-label="Search jobs"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                disabled={disabled}
                placeholder="Search job #, title, customer..."
                className={`${compactField} w-full pl-9`}
              />
            </div>
            <div className="max-h-56 overflow-y-auto rounded-lg border border-border">
              {filtered.length ? filtered.map((job) => (
                <button
                  key={job.id}
                  type="button"
                  aria-pressed={jobId === job.id}
                  disabled={disabled}
                  onClick={() => onJob(job.id)}
                  className={`flex w-full items-center justify-between gap-3 border-b border-border px-3 py-2.5 text-left last:border-b-0 wt-focus-ring ${jobId === job.id ? "bg-primary/10" : "hover:bg-accent/40"}`}
                >
                  <span className="min-w-0">
                    <span className="block font-mono text-xs text-primary">{job.number}</span>
                    <span className="block text-sm">{job.name}</span>
                    <span className="block text-xs text-muted-foreground">{job.customer ?? "—"}</span>
                  </span>
                  {jobId === job.id && <Check className="size-4 shrink-0 text-primary" />}
                </button>
              )) : <p className="px-4 py-8 text-center text-sm text-muted-foreground">
                {disabled ? "Job data is not connected yet." : "No matching jobs."}
              </p>}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
