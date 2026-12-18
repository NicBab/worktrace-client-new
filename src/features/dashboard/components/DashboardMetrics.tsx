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
  href?: string;
}[] = [
  {
    key: "activeToday",
    label: "Active Today",
    icon: ClipboardList,
    href: "/work-orders",
  },
  { key: "inField", label: "In Field", icon: Radio, href: "/dispatch" },
  {
    key: "completedWeek",
    label: "Completed (7d)",
    icon: CheckCircle2,
    href: "/work-orders",
  },
  {
    key: "openConflicts",
    label: "Open Conflicts",
    icon: AlertTriangle,
    href: "/dispatch",
  },
  {
    key: "dlrsToday",
    label: "DLRs Today",
    icon: FileText,
    href: "/daily-labor-reports",
  },
  { key: "jsasToday", label: "JSAs Today", icon: ShieldCheck, href: "/safety" },
  {
    key: "timesheetsToday",
    label: "Timesheets Today",
    icon: Clock,
    href: "/timesheets",
  },
  { key: "expensesToday", label: "Expenses Today", icon: Receipt },
];

export function DashboardMetrics({
  metrics,
}: {
  metrics?: OfficeDashboardData["metrics"];
}) {
  return (
    <div className="grid grid-cols-2 gap-4 xl:grid-cols-4">
      {cards.map(({ key, label, icon: Icon, href }) => {
        const content = (
          <>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-1 text-2xl font-semibold tracking-tight tabular-nums">
                  {metrics?.[key] ?? "—"}
                </p>
              </div>
              <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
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
