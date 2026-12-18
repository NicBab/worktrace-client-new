"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { compactField } from "@/components/ui/WorkspaceTable";
import type { ExpenseJobOption } from "@/features/expenses/expenses.types";

const statusColors: Record<string, string> = {
  "in progress": "border-blue-500/20 bg-blue-500/10 text-blue-400",
  "on site": "border-blue-500/20 bg-blue-500/10 text-blue-400",
  scheduled: "border-cyan-500/20 bg-cyan-500/10 text-cyan-400",
  dispatched: "border-indigo-500/20 bg-indigo-500/10 text-indigo-400",
};

function JobSummary({ job }: { job: ExpenseJobOption }) {
  return (
    <div className="min-w-0 flex-1">
      <div className="flex flex-wrap items-center gap-2">
        <span className="font-mono text-sm font-medium text-primary">
          {job.number}
        </span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium ${statusColors[job.status.toLowerCase()] ?? "border-border bg-muted/50 text-muted-foreground"}`}
        >
          <span className="size-1.5 rounded-full bg-current opacity-80" />
          {job.status}
        </span>
      </div>
      <p className="truncate text-xs text-muted-foreground">
        {job.title} · {job.customer}
      </p>
    </div>
  );
}

export function ExpenseJobPicker({
  jobs,
  selected,
  onSelect,
  id,
}: {
  jobs: readonly ExpenseJobOption[];
  selected: ExpenseJobOption | null;
  onSelect: (job: ExpenseJobOption | null) => void;
  id: string;
}) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const matches = jobs
    .filter(
      (job) =>
        !["completed", "cancelled"].includes(job.status.toLowerCase()) &&
        `${job.number} ${job.title} ${job.customer}`
          .toLowerCase()
          .includes(query),
    )
    .slice(0, query ? 20 : 12);
  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">
        Job # <span className="text-destructive">*</span>
      </label>
      {selected ? (
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card p-3">
          <JobSummary job={selected} />
          <button
            type="button"
            onClick={() => {
              setSearch("");
              onSelect(null);
            }}
            className="shrink-0 rounded-md px-2 py-1 text-xs hover:bg-accent wt-focus-ring"
          >
            Change
          </button>
        </div>
      ) : (
        <>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              id={id}
              aria-label="Search job number, customer, or title"
              autoComplete="off"
              placeholder="Search job #, customer, or title"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={`${compactField} h-11! w-full pl-9`}
            />
          </div>
          <div
            className="h-56 overflow-y-auto rounded-lg border border-border divide-y divide-border"
            aria-label="Active jobs"
          >
            {matches.length ? (
              matches.map((job) => (
                <button
                  key={job.id}
                  type="button"
                  onClick={() => onSelect(job)}
                  className="block w-full px-3 py-2.5 text-left transition-colors hover:bg-accent/50 wt-focus-ring"
                >
                  <JobSummary job={job} />
                </button>
              ))
            ) : (
              <p className="px-3 py-6 text-center text-xs text-muted-foreground">
                {jobs.length
                  ? "No active jobs match."
                  : "Job data is not connected yet."}
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
}
