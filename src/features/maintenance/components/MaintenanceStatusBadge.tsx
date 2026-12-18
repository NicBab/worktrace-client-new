import type { MaintenanceStatus } from "../maintenance.types";
import { maintenanceStatusLabels } from "../maintenance.utils";

const styles: Record<MaintenanceStatus, string> = {
  scheduled: "border-primary/25 bg-primary/10 text-primary",
  due_soon:
    "border-amber-500/20 bg-amber-500/10 text-amber-400 [.theme-light_&]:text-amber-700",
  overdue:
    "border-rose-500/20 bg-rose-500/10 text-rose-400 [.theme-light_&]:text-rose-700",
  completed:
    "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 [.theme-light_&]:text-emerald-700",
  cancelled: "border-border bg-muted/40 text-muted-foreground",
};

export function MaintenanceStatusBadge({
  status,
}: {
  status: MaintenanceStatus;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium ${styles[status]}`}
    >
      <span className="size-1.5 rounded-full bg-current opacity-80" />
      {maintenanceStatusLabels[status]}
    </span>
  );
}
