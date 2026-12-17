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
  { label: "Active jobs", icon: ClipboardList },
  { label: "Hours this week", icon: Clock },
  { label: "Open reports", icon: FileText },
  { label: "Pending expenses", icon: Wallet },
];
const actions = [
  {
    label: "Daily Labor Report",
    href: "/employee/reports?new=dlr",
    icon: FileText,
  },
  {
    label: "Safety Report",
    href: "/employee/reports?new=jsa",
    icon: ShieldCheck,
  },
  {
    label: "Submit Expense",
    href: "/employee/expenses?new=expense",
    icon: Wallet,
  },
  { label: "Check Out Tool", href: "/employee/tools", icon: Wrench },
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
        {stats.map(({ label, icon: Icon }) => (
          <div key={label} className="wt-surface p-4">
            <div className="flex items-center gap-1.5 text-muted-foreground">
              <Icon className="size-3.5" />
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
        {actions.map(({ label, href, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="wt-surface flex flex-col gap-2 p-4 transition-colors hover:border-primary/40 hover:bg-accent/30"
          >
            <Icon className="size-4 text-primary" />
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
