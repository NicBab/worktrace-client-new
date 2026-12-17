"use client";
import { useState, useRef, useEffect } from "react";
import {
  Check,
  ClipboardList,
  FileText,
  FolderKanban,
  Plus,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import type { JobSource } from "@/features/reports/report.types";
import { outline } from "@/components/ui/ReportEditorUI";
export function CreateFieldReportDialog({
  kind,
  jobs,
  onClose,
  onCreate,
}: {
  kind: "dlr" | "safety";
  jobs: readonly JobSource[];
  onClose: () => void;
  onCreate?: (job: JobSource) => Promise<void>;
}) {
  const [source, setSource] = useState<JobSource["kind"]>("workOrder");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<JobSource>();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const node = dialog.current;
    node?.showModal();
    return () => node?.close();
  }, []);
  const Icon = kind === "dlr" ? FileText : ShieldCheck;
  const rows = jobs.filter(
    (j) =>
      j.kind === source &&
      `${j.number} ${j.name} ${j.customer}`
        .toLowerCase()
        .includes(search.trim().toLowerCase()),
  );
  async function create() {
    if (!selected || !onCreate || busy) return;
    setBusy(true);
    setError("");
    try {
      await onCreate(selected);
      onClose();
    } catch {
      setError("Unable to create draft. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <dialog
      ref={dialog}
      onCancel={(e) => {
        e.preventDefault();
        if (!busy) onClose();
      }}
      aria-labelledby="create-report-title"
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-[560px] overflow-y-auto rounded-xl border border-border bg-background p-6 text-foreground backdrop:bg-black/75"
    >
      <div className="space-y-3">
        <header className="flex items-center justify-between">
          <h2
            id="create-report-title"
            className="flex items-center gap-2 text-lg font-semibold"
          >
            <Icon className="size-5 text-primary" />
            New {kind === "dlr" ? "Daily Labor Report" : "Safety Report"}
          </h2>
          <button aria-label="Close" disabled={busy} onClick={onClose}>
            <X className="size-4 text-muted-foreground" />
          </button>
        </header>
        <p className="text-sm text-muted-foreground">
          Pick a work order or project. Customer, job name, and job details fill
          in automatically.
        </p>
        <div className="grid grid-cols-2 gap-2">
          {(
            [
              { key: "workOrder", label: "Work Order", icon: ClipboardList },
              { key: "project", label: "Project", icon: FolderKanban },
            ] as const
          ).map(({ key, label, icon: TabIcon }) => (
            <button
              key={key}
              disabled={busy}
              aria-pressed={source === key}
              onClick={() => {
                setSource(key);
                setSearch("");
                setSelected(undefined);
              }}
              className={`flex items-center justify-center gap-2 rounded-xl border py-3 ${source === key ? "border-primary/50 bg-primary/10 text-primary" : "border-border bg-muted/20 text-muted-foreground"}`}
            >
              <TabIcon size={17} />
              {label}
            </button>
          ))}
        </div>
        <label className="flex items-center gap-2 rounded-lg border border-border px-3 py-2">
          <Search size={18} className="text-muted-foreground" />
          <input
            aria-label="Search jobs"
            className="w-full bg-transparent outline-none"
            placeholder={
              source === "project"
                ? "Search project #, name, or customer..."
                : "Search job #, name, or customer..."
            }
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
        <div className="max-h-[360px] overflow-y-auto rounded-xl border border-border">
          {rows.map((j) => (
            <button
              key={j.id}
              disabled={busy}
              aria-pressed={selected?.id === j.id}
              onClick={() => setSelected(j)}
              className={`flex w-full items-center justify-between border-b border-border p-3 text-left last:border-0 ${selected?.id === j.id ? "bg-primary/10" : "hover:bg-muted/30"}`}
            >
              <span>
                <span className="block font-mono text-sm text-primary">
                  {j.number}
                </span>
                <span className="block text-sm">{j.name}</span>
                <span className="block text-sm text-muted-foreground">
                  {j.customer}
                </span>
              </span>
              {selected?.id === j.id && (
                <Check size={18} className="text-primary" />
              )}
            </button>
          ))}
          {!rows.length && (
            <p className="p-6 text-center text-sm text-muted-foreground">
              {onCreate
                ? "No matching jobs."
                : "Job data is not connected yet."}
            </p>
          )}
        </div>
        {selected && (
          <dl className="wt-surface space-y-1.5 p-3 text-sm">
            {[
              ["Job number", selected.number],
              ["Job name", selected.name],
              ["Customer", selected.customer],
              [
                "Project #",
                selected.projectNumber ??
                  (selected.kind === "project" ? selected.number : "—"),
              ],
              ["Site", selected.site ?? "—"],
            ].map(([label, value]) => (
              <div key={label} className="flex justify-between gap-3">
                <dt className="text-muted-foreground">{label}</dt>
                <dd className="text-right">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {error && (
          <p role="alert" className="text-sm text-red-500">
            {error}
          </p>
        )}
        <footer className="flex justify-end gap-3">
          <button disabled={busy} className={outline} onClick={onClose}>
            Cancel
          </button>
          <button
            disabled={!selected || !onCreate || busy}
            onClick={create}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground disabled:opacity-40"
          >
            <Plus size={16} />
            {busy ? "Creating…" : kind === "dlr" ? "Create DLR" : "Create JSA"}
          </button>
        </footer>
      </div>
    </dialog>
  );
}
