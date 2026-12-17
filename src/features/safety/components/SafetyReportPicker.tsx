"use client";

import {
  ClipboardList,
  ShieldCheck,
  FolderKanban,
  Plus,
  Search,
  X,
} from "lucide-react";
import { useState } from "react";
import { field, outline, primary, type SafetyJob } from "../safety.types";

export function SafetyReportPicker({
  jobs,
  onClose,
  onSelect,
}: {
  jobs: SafetyJob[];
  onClose: () => void;
  onSelect: (job: SafetyJob) => void;
}) {
  const [kind, setKind] = useState<SafetyJob["kind"]>("Work Order");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<SafetyJob | null>(null);
  const visible = jobs.filter(
    (job) =>
      job.kind === kind &&
      `${job.number} ${job.name} ${job.customer}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <section
        role="dialog"
        aria-modal="true"
        aria-label="New Safety Report"
        className="flex flex-col rounded-xl border border-border bg-background p-5"
        style={{
          width: "100%",
          maxWidth: 540,
          minWidth: 0,
          maxHeight: "calc(100dvh - 32px)",
          boxSizing: "border-box",
          gap: 12,
        }}
      >
        <header className="flex items-start justify-between">
          <h2 className="flex items-center gap-2 text-lg font-semibold">
            <ShieldCheck className="size-5 text-primary" />
            New Safety Report
          </h2>
          <button aria-label="Close" onClick={onClose}>
            <X className="size-5 text-muted-foreground" />
          </button>
        </header>
        <p className="text-sm text-muted-foreground">
          Pick a work order or project. Customer, job name, and job details fill
          in automatically.
        </p>
        <div className="grid grid-cols-2" style={{ gap: 8 }}>
          {(["Work Order", "Project"] as const).map((value) => {
            const Icon = value === "Work Order" ? ClipboardList : FolderKanban;
            return (
              <button
                key={value}
                onClick={() => {
                  setKind(value);
                  setSelected(null);
                }}
                className={`flex h-12 items-center justify-center gap-2 rounded-lg border text-sm ${kind === value ? "border-primary/40 bg-primary/10 text-primary" : "border-border bg-card text-muted-foreground"}`}
              >
                <Icon className="size-4" />
                {value}
              </button>
            );
          })}
        </div>
        <label className="relative">
          <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
          <input
            className={`${field} pl-9`}
            placeholder="Search job #, name, or customer..."
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setSelected(null);
            }}
          />
        </label>
        <div
          className="min-h-0 overflow-y-auto rounded-lg border border-border"
          style={{ maxHeight: 600 }}
        >
          {visible.map((job) => (
            <button
              key={job.id}
              onClick={() => setSelected(job)}
              className={`block w-full border-b border-border p-3 text-left last:border-0 hover:bg-accent ${selected?.id === job.id ? "bg-primary/10" : ""}`}
            >
              <p className="font-mono text-xs text-primary">{job.number}</p>
              <p className="text-sm">{job.name}</p>
              <p className="text-xs text-muted-foreground">{job.customer}</p>
            </button>
          ))}
          {!visible.length && (
            <p className="p-8 text-center text-sm text-muted-foreground">
              No matching {kind.toLowerCase()}s available.
            </p>
          )}
        </div>
        <footer className="flex justify-end gap-3">
          <button className={outline} onClick={onClose}>
            Cancel
          </button>
          <button
            className={primary}
            disabled={!selected}
            onClick={() => selected && onSelect(selected)}
          >
            <Plus className="size-4" />
            Create JSA
          </button>
        </footer>
      </section>
    </div>
  );
}
