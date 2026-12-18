import { AlertTriangle, Calendar, CheckCircle2 } from "lucide-react";
import type {
  CompletedMaintenanceRecord,
  MaintenanceSchedule,
} from "../maintenance.types";

export function MaintenanceMetrics({
  schedules,
  records,
}: {
  schedules?: readonly MaintenanceSchedule[];
  records?: readonly CompletedMaintenanceRecord[];
}) {
  const metrics = [
    {
      label: "Overdue",
      value: schedules?.filter(({ status }) => status === "overdue").length,
      icon: AlertTriangle,
      color: "text-destructive",
    },
    {
      label: "Due Soon",
      value: schedules?.filter(({ status }) => status === "due_soon").length,
      icon: AlertTriangle,
      color: "text-amber-400 [.theme-light_&]:text-amber-700",
    },
    {
      label: "Schedules",
      value: schedules?.length,
      icon: Calendar,
      color: "text-primary",
    },
    {
      label: "Completed Records",
      value: records?.length,
      icon: CheckCircle2,
      color: "text-emerald-400 [.theme-light_&]:text-emerald-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {metrics.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="wt-surface space-y-1.5 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <Icon className={`size-4 shrink-0 ${color}`} aria-hidden="true" />
          </div>
          <p className="text-2xl font-semibold tracking-tight tabular-nums">
            {value ?? "—"}
          </p>
        </div>
      ))}
    </div>
  );
}
