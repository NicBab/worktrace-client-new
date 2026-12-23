"use client";
import {
  LayoutDashboard,
  Calendar,
  Users,
  Activity,
  FolderOpen,
  Receipt,
  DollarSign,
} from "lucide-react";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { useState, type ReactNode } from "react";
import {
  ClipboardList,
  FileText,
  ShieldCheck,
  Plus,
  Download,
  ArrowLeft,
  FolderKanban,
  Radio,
} from "lucide-react";
import {
  type Project,
  date,
  money,
  primary,
  outline,
  statuses,
} from "../projects.types";
import type { WorkOrder } from "@/features/work-orders/work-orders.types";
import { WorkOrderForm } from "@/features/work-orders/components/WorkOrderForm";
const tabs = [
  { key: "Overview", label: "Overview", icon: LayoutDashboard },
  { key: "Work Orders", label: "Work Orders", icon: ClipboardList },
  { key: "Schedule", label: "Schedule", icon: Calendar },
  { key: "Team", label: "Team", icon: Users },
  { key: "Activity", label: "Activity", icon: Activity },
  { key: "Reports", label: "Reports", icon: FileText },
  { key: "Documents", label: "Documents", icon: FolderOpen },
  { key: "Estimates", label: "Estimates", icon: Receipt },
  { key: "Financials", label: "Financials", icon: DollarSign },
] as const;
export function Status({ value }: { value: Project["status"] }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs ${["active", "completed"].includes(value) ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400" : value === "on_hold" ? "border-amber-500/20 bg-amber-500/10 text-amber-400" : "border-border bg-muted/40 text-muted-foreground"}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {statuses[value]}
    </span>
  );
}
export function Progress({ value }: { value: number }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
        <div
          className="h-full bg-primary"
          style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
        />
      </div>
      <span className="text-xs text-muted-foreground">{value}%</span>
    </div>
  );
}
function Panel({
  title,
  children,
  action,
  description,
}: {
  title: string;
  children: ReactNode;
  action?: ReactNode;
  description?: string;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-card">
      <header className="flex items-center justify-between border-b border-border px-4 py-3">
        <div>
          <h3 className="text-sm font-medium">{title}</h3>
          {description && (
            <p className="mt-1 text-xs text-muted-foreground">{description}</p>
          )}
        </div>
        {action}
      </header>
      {children}
    </section>
  );
}
function Rows({ rows }: { rows: [string, ReactNode][] }) {
  return (
    <div className="space-y-3 p-4 text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="flex justify-between gap-3">
          <span className="text-muted-foreground">{label}</span>
          <span>{value || "—"}</span>
        </div>
      ))}
    </div>
  );
}
function Empty({ title, description }: { title: string; description: string }) {
  return (
    <div className="flex flex-col items-center px-4 py-10 text-center">
      <span className="mb-4 grid size-12 place-items-center rounded-xl border border-border text-muted-foreground">
        <FileText className="size-5" />
      </span>
      <p className="text-sm font-medium">{title}</p>
      <p className="mt-1 max-w-sm text-xs text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
export function ProjectDetail({
  project: p,
  orders,
  back,
  edit,
  exportProject,
  addOrder,
  canManage,
}: {
  project: Project;
  orders: WorkOrder[];
  back: () => void;
  edit: () => void;
  exportProject: () => void;
  addOrder: (w: WorkOrder) => void;
  canManage: boolean;
}) {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("Overview");
  const [creating, setCreating] = useState(false);
  const schedule: [string, ReactNode][] = [
    ["Planned start", date(p.plannedStartAt)],
    ["Planned end", date(p.plannedEndAt)],
  ];
  const team: [string, ReactNode][] = [
    ["Project Manager", p.projectManagerName],
    ["Field Supervisor", p.fieldSupervisorName],
  ];
  const work = (
    <Panel title="Work Orders">
      {orders.length ? (
        orders.map((w) => (
          <div
            key={w.id}
            className="flex items-center justify-between gap-2 border-b border-border p-4 last:border-0"
          >
            <div>
              <p className="text-sm font-medium">{w.title}</p>
              <p className="font-mono text-xs text-muted-foreground">
                {w.workOrderNumber || "—"}
                {tab === "Work Orders" && ` · ${w.customerName}`}
              </p>
            </div>
            <div className="flex gap-2 text-xs">
              <span className="rounded border border-border px-2 py-0.5 capitalize">
                {w.priority}
              </span>
              <span className="rounded border border-border px-2 py-0.5 capitalize">
                {w.status.replaceAll("_", " ")}
              </span>
            </div>
          </div>
        ))
      ) : (
        <Empty
          title="No work orders"
          description="No work orders linked to this project."
        />
      )}
    </Panel>
  );
  return (
    <div className="space-y-4">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <button
              onClick={back}
              className="flex items-center gap-1 text-muted-foreground"
            >
              <ArrowLeft className="size-3.5" />
              Back
            </button>
            <span className="text-muted-foreground">/</span>
            <button onClick={back} className="text-muted-foreground">
              Projects
            </button>
            <span>/</span>
            {p.name}
          </div>
          <h1 className="flex items-center gap-2.5 text-xl font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
              <FolderKanban className="size-4" />
            </span>
            {p.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {p.projectNumber || "—"} · {p.customerName || "—"}
          </p>
        </div>
        <div className="flex gap-2">
          <button className={outline} onClick={exportProject}>
            <Download className="size-4" />
            Export
          </button>
          {canManage && (
            <>
              <button className={primary} onClick={() => setCreating(true)}>
                <ClipboardList className="size-4" />
                New Work Order
              </button>
              <button className={outline} onClick={edit}>
                Edit
              </button>
            </>
          )}
        </div>
      </header>
      <SectionTabs
        tabs={tabs}
        value={tab}
        onChange={setTab}
        label="Project sections"
      />
      {tab === "Overview" && (
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <Panel title="Project information">
              <div className="space-y-3 p-4 text-sm">
                <p>{p.description || "—"}</p>
                <div>
                  <p className="mb-1 text-xs text-muted-foreground">Scope</p>
                  {p.scope || "—"}
                </div>
              </div>
            </Panel>
            {work}
          </div>
          <div className="space-y-4">
            <Panel title="Ownership">
              <Rows
                rows={[
                  ["Status", <Status key="status" value={p.status} />],
                  ["PM", p.projectManagerName],
                  ["Supervisor", p.fieldSupervisorName],
                ]}
              />
            </Panel>
            <Panel title="Schedule">
              <Rows rows={schedule} />
              <div className="px-4 pb-4">
                <Progress value={p.progressPercent} />
              </div>
            </Panel>
            <Panel title="Customer references">
              <p className="p-4 text-sm">
                <span className="text-muted-foreground">PO: </span>
                {p.customerPoNumber || "—"}
              </p>
            </Panel>
          </div>
        </div>
      )}
      {tab === "Work Orders" && work}
      {tab === "Schedule" && (
        <Panel title="Schedule">
          <Rows
            rows={[...schedule, ["Actual start", "—"], ["Actual end", "—"]]}
          />
        </Panel>
      )}
      {tab === "Team" && (
        <Panel title="Project Team">
          <Rows rows={team} />
        </Panel>
      )}
      {tab === "Activity" && (
        <Panel title="Activity">
          {orders.length ? (
            <div className="space-y-4 p-4">
              {orders.map((w) => (
                <div key={w.id} className="flex gap-3">
                  <span className="grid size-9 place-items-center rounded-xl border border-border text-muted-foreground">
                    <Radio className="size-4" />
                  </span>
                  <div className="text-sm">
                    {w.workOrderNumber || "—"} — {w.title} ({w.status})
                    <p className="text-xs text-muted-foreground">
                      {new Date(w.updated_date).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <Empty
              title="No activity"
              description="Project activity will appear here."
            />
          )}
        </Panel>
      )}
      {tab === "Reports" && (
        <>
          <div className="flex justify-end gap-2">
            <button
              disabled
              title="Available after module integration"
              className={outline}
            >
              <ShieldCheck className="size-4" />
              New JSA
            </button>
            <button
              disabled
              title="Available after module integration"
              className={`${primary} opacity-50`}
            >
              <Plus className="size-4" />
              New DLR
            </button>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            {["Daily Labor Reports", "Safety Reports"].map((t) => (
              <Panel key={t} title={t} description="0 report(s)">
                <Empty
                  title="No reports"
                  description="No reports linked to this project."
                />
              </Panel>
            ))}
          </div>
        </>
      )}
      {tab === "Documents" && (
        <Panel
          title="Documents"
          action={
            <button
              disabled
              title="Available after module integration"
              className={outline}
            >
              <FileText className="size-4" />
              Open Document Vault
            </button>
          }
        >
          <Empty
            title="No documents linked"
            description="Document management is available in the Document Vault. Upload and categorize documents there, then link them to this project."
          />
        </Panel>
      )}
      {tab === "Estimates" && (
        <Panel title="Estimates" description="0 linked to this project">
          <Empty
            title="No estimates"
            description="No estimates are linked to this project yet."
          />
        </Panel>
      )}
      {tab === "Financials" && (
        <Panel title="Financials (foundation)">
          <Rows
            rows={[
              ["Contract value", money(p.contractValue)],
              ["Budgeted labor hours", "—"],
              ["Budgeted materials", "—"],
              ["Budgeted equipment", "—"],
              ["Billing method", "—"],
            ]}
          />
        </Panel>
      )}
      {creating && (
        <WorkOrderForm
          onClose={() => setCreating(false)}
          onCreate={(w) => {
            addOrder({ ...w, customerName: p.customerName });
            setCreating(false);
          }}
        />
      )}
    </div>
  );
}
