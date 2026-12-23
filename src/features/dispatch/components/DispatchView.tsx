"use client";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { useAppSelector } from "@/store/hooks";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Radio,
  Calendar,
  AlertTriangle,
  Inbox,
  RefreshCw,
  Plus,
  List,
  Columns3,
  Map,
  Search,
  X,
} from "lucide-react";
import { statuses, priorities } from "@/features/work-orders/work-orders.types";
import { WorkOrderForm } from "@/features/work-orders/components/WorkOrderForm";
import {
  type DispatchOrder,
  surface,
  control,
  dateLabel,
  timeLabel,
} from "../dispatch.types";
import {
  DispatchList,
  DispatchKanban,
  DispatchCalendar,
  DispatchMap,
  DispatchCard,
  DispatchBadge,
} from "./DispatchPanels";
const views = [
  { key: "List", label: "List", icon: List },
  { key: "Kanban", label: "Kanban", icon: Columns3 },
  { key: "Calendar", label: "Calendar", icon: Calendar },
  { key: "Map", label: "Map", icon: Map },
] as const;
export function DispatchView({
  previewOrders,
}: { previewOrders?: DispatchOrder[] } = {}) {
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
function Workspace({ previewOrders }: { previewOrders?: DispatchOrder[] }) {
  const router = useRouter();
  const [orders, setOrders] = useState<DispatchOrder[]>(previewOrders ?? []);
  const [view, setView] = useState<(typeof views)[number]["label"]>("List");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [crew, setCrew] = useState("all");
  const [queue, setQueue] = useState(false);
  const [creating, setCreating] = useState(false);
  const [selected, setSelected] = useState<DispatchOrder | null>(null);
  const [updated, setUpdated] = useState(
    previewOrders ? "Sample data" : "Not connected",
  );
  const unscheduled = orders.filter((w) =>
    ["draft", "unscheduled"].includes(w.status),
  );
  const crews = Array.from(
    new Set(orders.map((w) => w.assignedCrewName).filter(Boolean)),
  );
  const filtered = orders.filter(
    (w) =>
      (queue || !unscheduled.includes(w)) &&
      (status === "all" || w.status === status) &&
      (priority === "all" || w.priority === priority) &&
      (crew === "all" || w.assignedCrewName === crew) &&
      `${w.title} ${w.workOrderNumber} ${w.customerName}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  const metrics = [
    {
      label: "Open Work Orders",
      value: orders.filter(
        (w) => !["completed", "cancelled"].includes(w.status),
      ).length,
      icon: Radio,
      tone: "text-primary",
    },
    {
      label: "Scheduled Today",
      value: orders.filter(
        (w) =>
          w.scheduledStartAt &&
          new Date(w.scheduledStartAt).toDateString() ===
            new Date().toDateString(),
      ).length,
      icon: Calendar,
      tone: "text-sky-400",
    },
    {
      label: "Unscheduled",
      value: orders.filter((w) => !w.scheduledStartAt).length,
      icon: Inbox,
      tone: "text-amber-400",
    },
    {
      label: "Open Conflicts",
      value: "—",
      icon: AlertTriangle,
      tone: "text-destructive",
    },
  ];
  const primary =
    "inline-flex h-8 items-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground";
  return (
    <div className="space-y-4">
      <header className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-1 text-muted-foreground"
            >
              <ArrowLeft className="size-3.5" />
              Back
            </button>
            <span className="text-muted-foreground/40">/</span>Dispatch
          </div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
              <Radio className="size-4" />
            </span>
            <h1 className="text-xl font-semibold tracking-tight">Dispatch</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Unified operational command center across all scheduled work.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <RefreshCw className="size-3" />
            {updated}
          </span>
          <button
            onClick={() =>
              setUpdated("Preview refreshed " + new Date().toLocaleTimeString())
            }
            className="flex items-center gap-1 text-xs"
          >
            <RefreshCw className="size-4" />
            Refresh
          </button>
          <button className={primary} onClick={() => setCreating(true)}>
            <Plus className="size-4" />
            New
          </button>
        </div>
      </header>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {metrics.map(({ label, value, icon: Icon, tone }) => (
          <div key={label} className={`${surface} p-4`}>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              {label}
              <Icon className={`size-4 ${tone}`} />
            </div>
            <p className="mt-1 text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5 rounded-full border border-border bg-muted/30 px-2.5 py-1">
          <span className="size-1.5 rounded-full bg-sky-400" />
          Manual refresh
        </span>
        <span>
          Use the Refresh button to load the latest dispatch data. UI preview
          only.
        </span>
      </div>
      <div className="flex flex-col gap-2 lg:flex-row">
        <SectionTabs
          tabs={views}
          value={view}
          onChange={setView}
          label="Dispatch views"
        />
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <label className="relative min-w-40 flex-1">
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <input
              aria-label="Search dispatch"
              placeholder="Search..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-9 w-full rounded-md border border-border bg-background pl-9 pr-3 text-sm"
            />
          </label>
          {[
            {
              label: "Status",
              value: status,
              set: setStatus,
              options: Object.entries(statuses),
              all: "All",
            },
            {
              label: "Priority",
              value: priority,
              set: setPriority,
              options: Object.entries(priorities),
              all: "All",
            },
            {
              label: "Crew",
              value: crew,
              set: setCrew,
              options: crews.map((c) => [c, c]),
              all: "All crews",
            },
          ].map((f) => (
            <select
              key={f.label}
              aria-label={f.label}
              value={f.value}
              onChange={(e) => f.set(e.target.value)}
              className="h-9 w-32 rounded-md border border-border bg-background px-3 text-sm"
            >
              <option value="all">{f.all}</option>
              {f.options.map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          ))}
          <button
            aria-pressed={queue}
            onClick={() => setQueue((v) => !v)}
            className={`${control} ${queue ? "bg-primary text-primary-foreground" : ""}`}
          >
            <Inbox className="size-4" />
            Unscheduled ({unscheduled.length})
          </button>
        </div>
      </div>
      {queue && (
        <section className={`${surface} p-4`}>
          <h2 className="text-sm font-medium">Unscheduled Work Queue</h2>
          <p className="text-xs text-muted-foreground">
            Assign a crew or schedule work during module integration.
          </p>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 xl:grid-cols-4">
            {unscheduled.map((w) => (
              <DispatchCard key={w.id} order={w} onOpen={setSelected} />
            ))}
          </div>
          {!unscheduled.length && (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No unscheduled work orders.
            </p>
          )}
        </section>
      )}
      {view === "List" ? (
        <DispatchList orders={filtered} onOpen={setSelected} />
      ) : view === "Kanban" ? (
        <DispatchKanban orders={filtered} onOpen={setSelected} />
      ) : view === "Calendar" ? (
        <DispatchCalendar orders={filtered} onOpen={setSelected} />
      ) : (
        <DispatchMap
          orders={filtered}
          onOpen={setSelected}
          preview={!!previewOrders}
        />
      )}{" "}
      {creating && (
        <WorkOrderForm
          onClose={() => setCreating(false)}
          onCreate={(w) => {
            setOrders((p) => [...p, w]);
            setCreating(false);
          }}
        />
      )}
      {selected && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40">
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Work order details"
            className="h-full w-full max-w-md overflow-y-auto border-l border-border bg-card p-5"
          >
            <div className="flex justify-between">
              <div>
                <p className="font-mono text-xs text-primary">
                  {selected.workOrderNumber || "—"}
                </p>
                <h2 className="text-lg font-semibold">{selected.title}</h2>
              </div>
              <button aria-label="Close" onClick={() => setSelected(null)}>
                <X className="size-5" />
              </button>
            </div>
            <div className="my-4 flex gap-2">
              <DispatchBadge value={selected.priority} />
              <DispatchBadge value={selected.status} dot />
            </div>
            {[
              ["Customer", selected.customerName],
              ["Site", selected.siteName],
              ["Crew", selected.assignedCrewName],
              [
                "Schedule",
                `${dateLabel(selected.scheduledStartAt)} ${timeLabel(selected.scheduledStartAt)}`,
              ],
              ["Description", selected.description],
            ].map(([label, value]) => (
              <div key={label} className="mb-4">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-sm">{value || "—"}</p>
              </div>
            ))}
          </aside>
        </div>
      )}
    </div>
  );
}
