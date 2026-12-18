import { Building2, Clock, Star } from "lucide-react";
import type { Vendor } from "../vendors.types";

export function VendorMetrics({ vendors }: { vendors?: readonly Vendor[] }) {
  const leadTimes = (vendors ?? [])
    .map((vendor) => vendor.leadTimeDays ?? 0)
    .filter((days) => Number.isFinite(days) && days > 0);
  const averageLeadTime = leadTimes.length
    ? `${Math.round(leadTimes.reduce((sum, days) => sum + days, 0) / leadTimes.length)} d`
    : undefined;

  const metrics = [
    {
      label: "Total Vendors",
      value: vendors?.length,
      icon: Building2,
      color: "text-primary",
    },
    {
      label: "Active",
      value: vendors?.filter((vendor) => vendor.isActive).length,
      icon: Star,
      color: "text-emerald-400 [.theme-light_&]:text-emerald-600",
    },
    {
      label: "Inactive",
      value: vendors?.filter((vendor) => !vendor.isActive).length,
      icon: Building2,
      color: "text-muted-foreground",
    },
    {
      label: "Avg Lead Time",
      value: averageLeadTime,
      icon: Clock,
      color: "text-amber-400 [.theme-light_&]:text-amber-600",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {metrics.map(({ label, value, icon: Icon, color }) => (
        <div key={label} className="wt-surface space-y-1.5 p-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-medium text-muted-foreground">{label}</p>
            <Icon className={`size-4 shrink-0 ${color}`} />
          </div>
          <p className="text-2xl font-semibold tracking-tight tabular-nums">
            {value ?? "—"}
          </p>
        </div>
      ))}
    </div>
  );
}
