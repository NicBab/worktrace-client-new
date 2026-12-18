"use client";
import {
  ClipboardList,
  FolderKanban,
  FileText,
  Receipt,
  CheckSquare,
  FolderOpen,
} from "lucide-react";
import {
  RecordBadge,
  RecordRow,
  RecordEmpty,
} from "@/components/ui/RecordPanel";
import type { CustomerDashboardData } from "../customer-dashboard.types";
type Destination =
  | "work-orders"
  | "projects"
  | "estimates"
  | "approvals"
  | "invoices"
  | "documents";
export function CustomerDashboard({
  name,
  data,
  onNavigate,
}: {
  name?: string;
  data?: CustomerDashboardData;
  onNavigate: (section: Destination, id?: string) => void;
}) {
  const metrics = [
    {
      label: "Active Work Orders",
      value: data?.metrics.activeWorkOrders,
      icon: ClipboardList,
      section: "work-orders",
    },
    {
      label: "Active Projects",
      value: data?.metrics.activeProjects,
      icon: FolderKanban,
      section: "projects",
    },
    {
      label: "Pending Estimates",
      value: data?.metrics.pendingEstimates,
      icon: FileText,
      section: "estimates",
    },
    {
      label: "Pending Approvals",
      value: data?.metrics.pendingApprovals,
      icon: CheckSquare,
      section: "approvals",
    },
    {
      label: "Open Invoices",
      value: data?.metrics.openInvoices,
      icon: Receipt,
      section: "invoices",
    },
    {
      label: "Amount Due",
      value: data?.metrics.amountDue,
      icon: Receipt,
      section: "invoices",
    },
  ] as const;
  const panels = [
    {
      label: "Active Work Orders",
      slug: "work-orders",
      icon: ClipboardList,
      rows: data?.workOrders,
    },
    {
      label: "Pending Estimates",
      slug: "estimates",
      icon: FileText,
      rows: data?.estimates,
    },
    {
      label: "Open Invoices",
      slug: "invoices",
      icon: Receipt,
      rows: data?.invoices,
    },
    {
      label: "Recent Documents",
      slug: "documents",
      icon: FolderOpen,
      rows: data?.documents,
    },
  ] as const;
  return (
    <div className="max-w-5xl space-y-6">
      <header>
        <h1 className="text-2xl font-semibold tracking-tight">
          {name ? `Welcome, ${name}` : "Customer dashboard"}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          View your work orders, projects, estimates, invoices, and documents.
        </p>
      </header>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
        {metrics.map(({ label, value, icon: Icon, section }) => (
          <button
            type="button"
            onClick={() => onNavigate(section)}
            className="wt-surface flex min-h-28 items-start justify-between gap-2 p-4 text-left hover:border-primary/40 wt-focus-ring"
            key={label}
          >
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="mt-2 break-words text-xl font-semibold">
                {value ?? "—"}
              </p>
            </div>
            <span className="grid size-8 shrink-0 place-items-center rounded-xl border border-primary/15 bg-primary/10 text-primary">
              <Icon className="size-4" />
            </span>
          </button>
        ))}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {panels.map(({ label, slug, icon: Icon, rows }) => (
          <section className="wt-surface overflow-hidden" key={slug}>
            <header className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
              <h2 className="text-sm font-medium">{label}</h2>
              <button
                type="button"
                className="text-xs text-primary hover:underline wt-focus-ring"
                onClick={() => onNavigate(slug)}
              >
                View all
              </button>
            </header>
            {rows?.length ? (
              rows.map((r) => (
                <RecordRow
                  key={r.id}
                  title={r.title}
                  subtitle={r.subtitle}
                  aside={
                    "amount" in r ? (
                      <span className="text-sm text-primary">{r.amount}</span>
                    ) : "status" in r ? (
                      <RecordBadge status={r.status} />
                    ) : undefined
                  }
                  onOpen={() => onNavigate(slug, r.id)}
                />
              ))
            ) : (
              <RecordEmpty
                message={
                  rows
                    ? "No records yet"
                    : "Business data is not connected yet."
                }
                icon={<Icon className="size-5" />}
              />
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
