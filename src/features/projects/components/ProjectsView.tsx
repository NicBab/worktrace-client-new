"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowLeft,
  CheckCircle2,
  DollarSign,
  Download,
  FolderKanban,
  Plus,
  Search,
  ChevronDown,
} from "lucide-react";
import { useAppSelector } from "@/store/hooks";
import { selectActiveOrganizationId } from "@/store/slices/workspaceSlice";
import { useCustomersQuery } from "@/store/api/customersApi";
import { authApi } from "@/store/api/authApi";
import type { Customer } from "@/features/customers/customer.types";
import type { WorkOrder } from "@/features/work-orders/work-orders.types";
import { ProjectForm } from "./ProjectForm";
import { ProjectDetail, Progress, Status } from "./ProjectDetail";
import {
  type Project,
  field,
  primary,
  outline,
  statuses,
  date,
  money,
} from "../projects.types";
type Preview = {
  projects: Project[];
  orders: Record<string, WorkOrder[]>;
  customers: Customer[];
};
export function ProjectsView({ preview }: { preview?: Preview } = {}) {
  const id = useAppSelector(selectActiveOrganizationId);
  const locationId = useAppSelector(
    (state) => state.workspace.activeLocationId,
  );
  return id ? (
    <Workspace
      key={JSON.stringify([id, locationId])}
      organizationId={id}
      preview={preview}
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
  const [records, setRecords] = useState<Project[]>(preview?.projects ?? []);
  const [orders, setOrders] = useState<Record<string, WorkOrder[]>>(
    preview?.orders ?? {},
  );
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [selected, setSelected] = useState<string | null>(null);
  const [editing, setEditing] = useState(false);
  const query = useCustomersQuery(
    { organizationId, page: 1 },
    { skip: !!preview },
  );
  const customers = preview?.customers ?? query.currentData?.customers ?? [];
  const session = authApi.endpoints.currentUser.useQuery("office");
  const role = session.currentData?.memberships.find(
    (m) => m.organizationId === organizationId,
  )?.role;
  const canManage =
    role !== undefined && ["OWNER", "ADMIN", "MANAGER"].includes(role);
  const current = records.find((p) => p.id === selected);
  const filtered = records.filter(
    (p) =>
      (status === "all" || p.status === status) &&
      `${p.name} ${p.projectNumber} ${p.customerName} ${p.projectManagerName}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  function exportRows(rows: Project[]) {
    const q = (v: string) =>
      '"' + (/^[=+@\-\t\r]/.test(v) ? "'" + v : v).replaceAll('"', '""') + '"';
    const csv = [
      [
        "Project",
        "Number",
        "Customer",
        "Manager",
        "Supervisor",
        "Start",
        "End",
        "Progress",
        "Status",
      ],
      ...rows.map((p) => [
        p.name,
        p.projectNumber,
        p.customerName,
        p.projectManagerName,
        p.fieldSupervisorName,
        p.plannedStartAt,
        p.plannedEndAt,
        String(p.progressPercent),
        statuses[p.status],
      ]),
    ]
      .map((r) => r.map(q).join(","))
      .join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = "projects.csv";
    a.click();
    URL.revokeObjectURL(url);
  }
  const metrics = [
    {
      label: "Total Projects",
      value: records.length,
      icon: FolderKanban,
      tone: "text-primary",
    },
    {
      label: "Active",
      value: records.filter((p) => p.status === "active").length,
      icon: Activity,
      tone: "text-emerald-400",
    },
    {
      label: "Completed",
      value: records.filter((p) => p.status === "completed").length,
      icon: CheckCircle2,
      tone: "text-sky-400",
    },
    {
      label: "Contract Value",
      value: money(records.reduce((s, p) => s + p.contractValue, 0)),
      icon: DollarSign,
      tone: "text-muted-foreground",
    },
  ];
  return (
    <>
      {current ? (
        <ProjectDetail
          key={current.id}
          project={current}
          orders={orders[current.id] ?? []}
          back={() => setSelected(null)}
          edit={() => setEditing(true)}
          exportProject={() => exportRows([current])}
          addOrder={(w) =>
            setOrders((prev) => ({
              ...prev,
              [current.id]: [...(prev[current.id] ?? []), w],
            }))
          }
          canManage={canManage}
        />
      ) : (
        <div className="space-y-6">
          <header className="flex items-start justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs">
                <button
                  onClick={() => router.back()}
                  className="flex items-center gap-1 text-muted-foreground"
                >
                  <ArrowLeft className="size-3.5" />
                  Back
                </button>
                <span className="text-muted-foreground">/</span>Projects
              </div>
              <h1 className="flex items-center gap-2.5 text-xl font-semibold">
                <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
                  <FolderKanban className="size-4" />
                </span>
                Projects
              </h1>
              <p className="text-sm text-muted-foreground">
                Group related work, schedules, costs, and documents.
              </p>
            </div>
            <div className="flex gap-2">
              <button className={outline} onClick={() => exportRows(filtered)}>
                <Download className="size-4" />
                Export
              </button>
              {canManage && (
                <button className={primary} onClick={() => setEditing(true)}>
                  <Plus className="size-4" />
                  New Project
                </button>
              )}
            </div>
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
          <section className="overflow-hidden rounded-xl border border-border bg-card">
            <div className="flex flex-col gap-2 border-b border-border p-3 sm:flex-row">
              <label className="relative flex-1">
                <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
                <input
                  aria-label="Search projects"
                  placeholder="Search projects..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className={`${field} pl-9`}
                />
              </label>
              <label className="relative sm:w-40">
                <select
                  aria-label="Status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  className={`${field} appearance-none bg-card pr-8`}
                >
                  <option value="all">All statuses</option>
                  {Object.entries(statuses).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
                <ChevronDown className="pointer-events-none absolute right-3 top-3 size-3.5 text-muted-foreground" />
              </label>
            </div>
            {filtered.length ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-border text-xs text-muted-foreground">
                    <tr>
                      {[
                        "Project",
                        "Customer",
                        "PM / Supervisor",
                        "Schedule",
                        "Progress",
                        "WOs",
                        "Status",
                      ].map((h) => (
                        <th key={h} className="px-4 py-2.5 font-medium">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((p) => (
                      <tr
                        key={p.id}
                        tabIndex={0}
                        onClick={() => setSelected(p.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelected(p.id);
                          }
                        }}
                        className="cursor-pointer border-b border-border/50 last:border-0 hover:bg-muted/30"
                      >
                        <td className="px-4 py-3">
                          <p className="font-medium">{p.name}</p>
                          <p className="font-mono text-xs text-muted-foreground">
                            {p.projectNumber || "—"}
                          </p>
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">
                          {p.customerName || "—"}
                        </td>
                        <td className="px-4 py-3 text-xs">
                          {p.projectManagerName || "—"}
                          <p className="text-muted-foreground">
                            {p.fieldSupervisorName}
                          </p>
                        </td>
                        <td className="whitespace-nowrap px-4 py-3 text-xs text-muted-foreground">
                          {date(p.plannedStartAt)} → {date(p.plannedEndAt)}
                        </td>
                        <td className="px-4 py-3">
                          <div className="w-24">
                            <Progress value={p.progressPercent} />
                          </div>
                        </td>
                        <td className="px-4 py-3 text-xs">
                          {orders[p.id]?.length ?? 0}
                        </td>
                        <td className="px-4 py-3">
                          <Status value={p.status} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="flex flex-col items-center py-12 text-center">
                <span className="mb-4 grid size-12 place-items-center rounded-xl border border-border text-muted-foreground">
                  <FolderKanban className="size-5" />
                </span>
                <p className="text-sm font-medium">No projects found</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Try adjusting your filters or create a new project.
                </p>
              </div>
            )}
          </section>
        </div>
      )}
      {editing && canManage && (
        <>
          <ProjectForm
            project={current}
            customers={customers}
            onClose={() => setEditing(false)}
            onSave={(p) => {
              setRecords((prev) =>
                prev.some((x) => x.id === p.id)
                  ? prev.map((x) => (x.id === p.id ? p : x))
                  : [...prev, p],
              );
              setSelected(p.id);
              setEditing(false);
            }}
          />
        </>
      )}
    </>
  );
}
