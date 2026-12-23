import { Users, HardHat, Calendar, ClipboardList } from "lucide-react";
import type { CrewRecord } from "../crews.types";

export function CrewMetrics({
  crews,
  openWorkOrders,
}: {
  crews?: readonly CrewRecord[];
  openWorkOrders?: number;
}) {
  const metrics = [
    {
      label: "Total Crews",
      value: crews?.length,
      icon: Users,
      color: "text-primary",
    },
    {
      label: "Active",
      value: crews?.filter((crew) => crew.isActive).length,
      icon: HardHat,
      color: "text-emerald-400 [.theme-light_&]:text-emerald-600",
    },
    {
      label: "Scheduled Today",
      value: crews?.reduce((total, crew) => total + crew.scheduledToday, 0),
      icon: Calendar,
      color: "text-sky-400 [.theme-light_&]:text-sky-600",
    },
    {
      label: "Open Work Orders",
      value: openWorkOrders,
      icon: ClipboardList,
      color: "text-muted-foreground",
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
