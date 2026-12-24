import Link from "next/link";
import {
  Radio,
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  Receipt,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type {
  DashboardMetricKey,
  OfficeDashboardData,
} from "../dashboard.types";

const cards: {
  key: DashboardMetricKey;
  label: string;
  icon: LucideIcon;
  color: string;
  href?: string;
}[] = [
  {
    key: "activeToday",
    label: "Active Today",
    icon: ClipboardList,
    color: "bg-blue-500/10 text-blue-400 ring-blue-500/20 [.theme-light_&]:text-blue-600",
    href: "/work-orders",
  },
  {
    key: "inField",
    label: "In Field",
    icon: Radio,
    color: "bg-cyan-500/10 text-cyan-400 ring-cyan-500/20 [.theme-light_&]:text-cyan-600",
    href: "/dispatch",
  },
  {
    key: "completedWeek",
    label: "Completed (7d)",
    icon: CheckCircle2,
    color: "bg-emerald-500/10 text-emerald-400 ring-emerald-500/20 [.theme-light_&]:text-emerald-600",
    href: "/work-orders",
  },
  {
    key: "openConflicts",
    label: "Open Conflicts",
    icon: AlertTriangle,
    color: "bg-red-500/10 text-red-400 ring-red-500/20 [.theme-light_&]:text-red-600",
    href: "/dispatch",
  },
  {
    key: "dlrsToday",
    label: "DLRs Today",
    icon: FileText,
    color: "bg-amber-500/10 text-amber-400 ring-amber-500/20 [.theme-light_&]:text-amber-600",
    href: "/daily-labor-reports",
  },
  {
    key: "jsasToday",
    label: "JSAs Today",
    icon: ShieldCheck,
    color: "bg-green-500/10 text-green-400 ring-green-500/20 [.theme-light_&]:text-green-600",
    href: "/safety",
  },
  {
    key: "timesheetsToday",
    label: "Timesheets Today",
    icon: Clock,
    color: "bg-purple-500/10 text-purple-400 ring-purple-500/20 [.theme-light_&]:text-purple-600",
    href: "/timesheets",
  },
  {
    key: "expensesToday",
    label: "Expenses Today",
    icon: Receipt,
    color: "bg-orange-500/10 text-orange-400 ring-orange-500/20 [.theme-light_&]:text-orange-600",
    href: "/financial/expenses",
  },
];

export function DashboardMetrics({
  metrics,
}: {
  metrics?: OfficeDashboardData["metrics"];
}) {
  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {cards.map(({ key, label, icon: Icon, color, href }) => {
        const content = (
          <>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                  {metrics?.[key] ?? "—"}
                </p>
              </div>
              <span className={`grid size-9 shrink-0 place-items-center rounded-xl ring-1 ${color}`}>
                <Icon className="size-4" aria-hidden="true" />
              </span>
            </div>
            <p
              className="mt-4 text-xs text-muted-foreground/60"
              aria-hidden="true"
            >
              —
            </p>
          </>
        );
        const className =
          "wt-surface flex min-h-[124px] flex-col justify-between p-4 sm:p-5";
        return href ? (
          <Link
            key={key}
            href={href}
            className={className + " hover:border-primary/40 wt-focus-ring"}
          >
            {content}
          </Link>
        ) : (
          <div key={key} className={className}>
            {content}
          </div>
        );
      })}
    </div>
  );
}
