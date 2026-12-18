"use client";
import Link from "next/link";
import { EmployeeRevisions } from "@/features/notifications/components/EmployeeRevisions";
import { PersonalClock } from "@/features/time-clock/components/PersonalClock";
import {
  ClipboardList,
  FileText,
  ShieldCheck,
  Wallet,
  Wrench,
  Clock,
} from "lucide-react";
import { authApi } from "@/store/api/authApi";
import { roleLabels } from "@/features/employees/employee.utils";
const stats = [
  {
    label: "Active jobs",
    icon: ClipboardList,
    color: "text-blue-500",
  },
  {
    label: "Hours this week",
    icon: Clock,
    color: "text-cyan-500",
  },
  {
    label: "Open reports",
    icon: FileText,
    color: "text-red-500",
  },
  {
    label: "Pending expenses",
    icon: Wallet,
    color: "text-emerald-500",
  },
];

const actions = [
  {
    label: "Daily Labor Reports",
    href: "/employee/reports?tab=dlr",
    icon: FileText,
    color: "text-amber-500",
  },
  {
    label: "Timesheets",
    href: "/employee/reports?tab=timesheets",
    icon: Clock,
    color: "text-purple-500",
  },
  {
    label: "Job Safety Reports",
    href: "/employee/reports?tab=safety",
    icon: ShieldCheck,
    color: "text-green-500",
  },
  {
    label: "Expenses",
    href: "/employee/expenses?tab=expense",
    icon: Wallet,
    color: "text-orange-500",
  },
];
export function EmployeeHome() {
  const { currentData: session } =
    authApi.endpoints.currentUser.useQuery("office");
  const member = session?.memberships.find((m) =>
    ["OWNER", "ADMIN", "MANAGER", "ACCOUNTING"].includes(m.role),
  );
  const now = new Date();
  const start = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate() - now.getDay(),
  );
  const end = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate() + 6,
  );
  const date = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
  const greeting =
    now.getHours() < 12
      ? "Good morning"
      : now.getHours() < 18
        ? "Good afternoon"
        : "Good evening";
  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div>
        <h1 className="text-xl font-semibold">
          {greeting}, {session?.user.firstName ?? "there"}
        </h1>
        <p className="text-sm text-muted-foreground">
          {member ? roleLabels[member.role] : "Management"} · Week of{" "}
          {date.format(start)} – {date.format(end)}
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map(({ label, icon: Icon, color }) => (
          <div key={label} className="wt-surface p-4">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Icon className={`size-3.5 ${color}`}  />
              <span className="text-xs uppercase tracking-wide">{label}</span>
            </div>
            <p
              className="mt-1 text-xl font-semibold tabular-nums"
              title="Data source not connected"
            >
              —
            </p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {actions.map(({ label, href, icon: Icon, color }) => (
          <Link
            key={href}
            href={href}
            className="wt-surface flex flex-col gap-2 p-4 transition-colors hover:border-primary/40 hover:bg-accent/30"
          >
            <Icon className={`size-4 ${color}`} />
            <span className="text-sm font-medium leading-tight">{label}</span>
          </Link>
        ))}
      </div>
      {session && member && <EmployeeRevisions />}
      {session && member && (
        <PersonalClock key={`${session.user.id}:${member.organizationId}`} />
      )}
    </div>
  );
}
