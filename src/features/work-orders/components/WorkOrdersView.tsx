"use client";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { Inbox, Clock, ClipboardCheck } from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  AlertTriangle,
  ArrowLeft,
  Calendar,
  ClipboardList,
  Plus,
  Search,
  ChevronDown,
  ChevronsUpDown,
  LayoutGrid,
  SlidersHorizontal,
  Download,
  X,
  ExternalLink,
} from "lucide-react";
import {
  statuses,
  priorities,
  matchesView,
  type WorkOrder,
  type View,
} from "../work-orders.types";
import { WorkOrderForm } from "./WorkOrderForm";
const columns = [
  { key: "workOrderNumber", label: "Work Order" },
  { key: "customerName", label: "Customer" },
  { key: "scheduledStartAt", label: "Schedule" },
  { key: "priority", label: "Priority" },
  { key: "status", label: "Status" },
  { key: "assignedCrewName", label: "Crew" },
  { key: "updated_date", label: "Updated" },
] as const;
type Key = (typeof columns)[number]["key"];
const primary =
  "inline-flex h-8 items-center justify-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90";
const field = "h-9 rounded-lg border border-border bg-background px-3 text-sm";
const tones: Record<string, string> = {
  emergency: "text-rose-400 bg-rose-500/10 border-rose-500/20",
  urgent: "text-orange-400 bg-orange-500/10 border-orange-500/20",
  high: "text-orange-400 bg-orange-500/10 border-orange-500/20",
  normal: "text-sky-400 bg-sky-500/10 border-sky-500/20",
  scheduled: "text-sky-400 bg-sky-500/10 border-sky-500/20",
  completed: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  work_complete: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
  dispatched: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
  on_site: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  in_progress: "text-blue-400 bg-blue-500/10 border-blue-500/20",
  en_route: "text-violet-400 bg-violet-500/10 border-violet-500/20",
  cancelled: "text-rose-400 bg-rose-500/10 border-rose-500/20",
};
function Badge({ value, dot = false }: { value: string; dot?: boolean }) {
  const tone =
    tones[value] ??
    ([
      "waiting_parts",
      "waiting_customer",
      "paused",
      "pending_review",
      "pending_signature",
      "safety_hold",
    ].includes(value)
      ? "text-amber-400 bg-amber-500/10 border-amber-500/20"
      : "text-muted-foreground bg-muted/40 border-border");
  return (
    <span
      className={`inline-flex max-w-[160px] items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium leading-tight ${tone}`}
    >
      {dot && <span className="size-1.5 shrink-0 rounded-full bg-current" />}
      {statuses[value as keyof typeof statuses] ??
        priorities[value as keyof typeof priorities] ??
        value}
    </span>
  );
}
function date(v: string) {
  return v
    ? new Date(v).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";
}
function time(v: string) {
  return new Date(v).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
  });
}
function Cell({ w, k }: { w: WorkOrder; k: Key }) {
  switch (k) {
    case "workOrderNumber":
      return (
        <>
          <p className="max-w-[240px] truncate font-medium text-foreground">
            {w.title}
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            {w.workOrderNumber || "—"}
          </p>
        </>
      );
    case "scheduledStartAt":
      return w.scheduledStartAt ? (
        <>
          <p className="text-xs font-medium">{date(w.scheduledStartAt)}</p>
          <p className="text-xs text-muted-foreground">
            {time(w.scheduledStartAt)}
          </p>
        </>
      ) : (
        <span className="text-xs text-muted-foreground">Unscheduled</span>
      );
    case "priority":
    case "status":
      return <Badge value={w[k]} dot={k === "status"} />;
    case "updated_date":
      return (
        <span className="text-xs text-muted-foreground">{date(w[k])}</span>
      );
    default:
      return <span className="text-muted-foreground">{w[k] || "—"}</span>;
  }
}
const tabs = [
  { key: "All", label: "All", icon: ClipboardList },
  { key: "Today", label: "Today", icon: Calendar },
  { key: "Unscheduled", label: "Unscheduled", icon: Inbox },
  { key: "Emergency", label: "Emergency", icon: AlertTriangle },
  { key: "Waiting", label: "Waiting", icon: Clock },
  { key: "Pending Review", label: "Pending Review", icon: ClipboardCheck },
] as const;
export function WorkOrdersView({
  previewOrders,
}: { previewOrders?: WorkOrder[] } = {}) {
  const { activeOrganizationId, activeLocationId } = useAppSelector(
    (state) => state.workspace,
  );
  return activeOrganizationId ? (
    <Workspace
      key={JSON.stringify([activeOrganizationId, activeLocationId])}
      previewOrders={previewOrders}
    />
  ) : (
    <p>Select an organization.</p>
  );
}
function Workspace({ previewOrders }: { previewOrders?: WorkOrder[] }) {
  const router = useRouter();
  const [records, setRecords] = useState<WorkOrder[]>(previewOrders ?? []);
  const [view, setView] = useState<Exclude<View, "My Work Orders">>("All");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [sort, setSort] = useState<{ key: Key; asc: boolean } | null>(null);
  const [hidden, setHidden] = useState<Key[]>([]);
  const [compact, setCompact] = useState(false);
  const [menu, setMenu] = useState<"layout" | "columns" | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [creating, setCreating] = useState(false);
  const filtered = records
    .filter(
      (w) =>
        matchesView(w, view) &&
        (status === "all" || w.status === status) &&
        (priority === "all" || w.priority === priority) &&
        `${w.title} ${w.workOrderNumber} ${w.customerName} ${w.siteName} ${w.assignedCrewName}`
          .toLowerCase()
          .includes(search.toLowerCase()),
    )
    .sort((a, b) =>
      sort
        ? a[sort.key].localeCompare(b[sort.key]) * (sort.asc ? 1 : -1)
        : Object.keys(priorities).indexOf(b.priority) -
            Object.keys(priorities).indexOf(a.priority) ||
          b.updated_date.localeCompare(a.updated_date),
    );
  const current = filtered.find((w) => w.id === selected);
  const visible = columns.filter((c) => !hidden.includes(c.key));
  const metrics = [
    {
      label: "Total Work Orders",
      value: records.length,
      icon: ClipboardList,
      tone: "text-primary",
    },
    {
      label: "Open",
      value: records.filter(
        (w) => !["completed", "cancelled"].includes(w.status),
      ).length,
      icon: Activity,
      tone: "text-sky-400",
    },
    {
      label: "In Progress",
      value: records.filter((w) =>
        ["dispatched", "en_route", "on_site", "in_progress", "paused"].includes(
          w.status,
        ),
      ).length,
      icon: Calendar,
      tone: "text-amber-400",
    },
    {
      label: "Needs Attention",
      value: records.filter((w) =>
        [
          "safety_hold",
          "waiting_parts",
          "waiting_customer",
          "pending_review",
        ].includes(w.status),
      ).length,
      icon: AlertTriangle,
      tone: "text-destructive",
    },
  ];
  function exportCsv() {
    const quote = (s: string) =>
      '"' + (/^[=+@\-\t\r]/.test(s) ? "'" + s : s).replaceAll('"', '""') + '"';
    const csv = [
      visible.map((c) => quote(c.label)).join(","),
      ...filtered.map((w) => visible.map((c) => quote(w[c.key])).join(",")),
    ].join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "work-orders.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  return (
    <div className="flex min-h-[calc(100dvh-104px)] flex-col gap-4">
      <header className="flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-1.5">
          <div className="flex items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex items-center gap-1 text-muted-foreground"
            >
              <ArrowLeft className="size-3.5" />
              Back
            </button>
            <span className="text-muted-foreground/30">/</span>Work Orders
          </div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
              <ClipboardList className="size-4" />
            </span>
            <h1 className="text-xl font-semibold tracking-tight">
              Work Orders
            </h1>
          </div>
          <p className="text-sm text-muted-foreground">
            The central operational record for every job.
          </p>
        </div>
        <button className={primary} onClick={() => setCreating(true)}>
          <Plus className="size-3.5" />
          New Work Order
        </button>
      </header>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {metrics.map(({ label, value, icon: Icon, tone }) => (
          <div
            key={label}
            className="rounded-xl border border-border bg-card p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-medium text-muted-foreground">
                {label}
              </p>
              <Icon className={`size-4 ${tone}`} />
            </div>
            <p className="mt-1 text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <SectionTabs
        tabs={tabs}
        value={view}
        label="Work order views"
        onChange={(next) => {
          setView(next);
          setSelected(null);
          setExpanded(false);
        }}
      />
      <div className="flex min-h-0 flex-1 gap-3">
        {!expanded && (
          <section className="min-w-0 flex-1 rounded-xl border border-border bg-card">
            <div className="flex flex-col gap-2 border-b border-border p-3 sm:flex-row">
              <label className="relative flex-1">
                <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                <input
                  aria-label="Search work orders"
                  placeholder="Search work orders..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className={`${field} w-full pl-9`}
                />
              </label>
              {[
                {
                  value: status,
                  set: setStatus,
                  options: statuses,
                  label: "statuses",
                  width: "sm:w-44",
                },
                {
                  value: priority,
                  set: setPriority,
                  options: priorities,
                  label: "priorities",
                  width: "sm:w-40",
                },
              ].map((f) => (
                <label key={f.label} className={`relative ${f.width}`}>
                  <select
                    aria-label={f.label}
                    value={f.value}
                    onChange={(e) => f.set(e.target.value)}
                    className={`${field} w-full appearance-none pr-8 bg-card`}
                  >
                    <option value="all">All {f.label}</option>
                    {Object.entries(f.options).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-3 size-3.5 text-muted-foreground" />
                </label>
              ))}
            </div>
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center px-6 py-12 text-center">
                <div className="mb-4 grid size-12 place-items-center rounded-xl bg-muted/40 text-muted-foreground ring-1 ring-border">
                  <ClipboardList className="size-5" />
                </div>
                <h3 className="text-sm font-medium">No work orders found</h3>
                <p className="mt-1 text-xs text-muted-foreground">
                  Try adjusting your filters or create a new work order.
                </p>
                <button
                  className={`${primary} mt-4`}
                  onClick={() => setCreating(true)}
                >
                  <Plus className="size-3.5" />
                  New Work Order
                </button>
              </div>
            ) : (
              <>
                <div className="relative flex h-9 items-center justify-end gap-6 px-4 text-xs">
                  <button
                    className="flex items-center gap-1.5"
                    onClick={() => setMenu(menu === "layout" ? null : "layout")}
                  >
                    <LayoutGrid className="size-4" />
                    Layout
                  </button>
                  <button
                    className="flex items-center gap-1.5"
                    onClick={() =>
                      setMenu(menu === "columns" ? null : "columns")
                    }
                  >
                    <SlidersHorizontal className="size-4" />
                    Columns
                  </button>
                  <button
                    className="flex items-center gap-1.5"
                    onClick={exportCsv}
                  >
                    <Download className="size-4" />
                    Export
                  </button>
                  {menu && (
                    <div className="absolute right-12 top-9 z-10 space-y-2 rounded-lg border border-border bg-card p-3 shadow-lg">
                      {menu === "layout" ? (
                        <label className="flex gap-2">
                          <input
                            type="checkbox"
                            checked={compact}
                            onChange={(e) => setCompact(e.target.checked)}
                          />
                          Compact rows
                        </label>
                      ) : (
                        columns.map((c) => (
                          <label key={c.key} className="flex gap-2">
                            <input
                              type="checkbox"
                              disabled={
                                c.key === "workOrderNumber" ||
                                c.key === "status"
                              }
                              checked={!hidden.includes(c.key)}
                              onChange={() =>
                                setHidden((p) =>
                                  p.includes(c.key)
                                    ? p.filter((k) => k !== c.key)
                                    : [...p, c.key],
                                )
                              }
                            />
                            {c.label}
                          </label>
                        ))
                      )}
                    </div>
                  )}
                </div>
                <div className="overflow-x-auto rounded-xl border border-border">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-border text-xs text-muted-foreground">
                      <tr>
                        {visible.map((c) => (
                          <th key={c.key} className="px-3 py-2.5 font-medium">
                            <button
                              className="flex items-center gap-1"
                              onClick={() =>
                                setSort((p) => ({
                                  key: c.key,
                                  asc: p?.key === c.key ? !p.asc : true,
                                }))
                              }
                            >
                              {c.label}
                              <ChevronsUpDown className="size-3 opacity-50" />
                            </button>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((w) => (
                        <tr
                          key={w.id}
                          tabIndex={0}
                          onKeyDown={(e) => {
                            if (e.key === "Enter" || e.key === " ") {
                              e.preventDefault();
                              setSelected(w.id);
                            }
                          }}
                          onClick={() => setSelected(w.id)}
                          className={`cursor-pointer border-b border-border/40 last:border-0 hover:bg-muted/40 ${selected === w.id ? "bg-primary/5" : ""}`}
                        >
                          {visible.map((c) => (
                            <td
                              key={c.key}
                              className={`px-4 ${compact ? "py-1.5" : "py-3"}`}
                            >
                              <Cell w={w} k={c.key} />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </section>
        )}
        {current && (
          <aside
            className={`rounded-xl border border-border bg-card ${expanded ? "flex-1" : "w-[340px] shrink-0"}`}
          >
            <div className="flex justify-between border-b border-border p-4">
              <div>
                <p className="font-mono text-xs text-primary">
                  {current.workOrderNumber || "—"}
                </p>
                <h2 className="font-semibold">{current.title}</h2>
                <div className="mt-2 flex gap-2">
                  <Badge value={current.status} dot />
                  <Badge value={current.priority} />
                </div>
              </div>
              <button
                aria-label="Close detail"
                onClick={() => {
                  setSelected(null);
                  setExpanded(false);
                }}
              >
                <X className="size-4" />
              </button>
            </div>
            <div className="space-y-4 p-4">
              {[
                ["Customer", current.customerName],
                ["Site", current.siteName],
                [
                  "Scheduled",
                  current.scheduledStartAt
                    ? `${date(current.scheduledStartAt)} · ${time(current.scheduledStartAt)}`
                    : "Unscheduled",
                ],
                ["Crew", current.assignedCrewName],
                ["Updated", date(current.updated_date)],
                ["Description", current.description],
              ].map(([l, v]) => (
                <div key={l}>
                  <p className="text-[10px] uppercase text-muted-foreground">
                    {l}
                  </p>
                  <p className="text-sm">{v || "—"}</p>
                </div>
              ))}
              <button
                className="flex w-full items-center justify-center gap-2 rounded-md border border-border p-2 text-xs"
                onClick={() => setExpanded((v) => !v)}
              >
                <ExternalLink className="size-3.5" />
                {expanded ? "Back to split view" : "Open Full Detail"}
              </button>
            </div>
          </aside>
        )}
      </div>
      {creating && (
        <WorkOrderForm
          onClose={() => setCreating(false)}
          onCreate={(w) => {
            setRecords((p) => [...p, w]);
            setCreating(false);
            setView("All");
            setSearch("");
            setStatus("all");
            setPriority("all");
          }}
        />
      )}
    </div>
  );
}
