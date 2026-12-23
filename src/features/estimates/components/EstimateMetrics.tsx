import { CheckCircle2, DollarSign, FileText, Send } from "lucide-react";
import type { EstimateRecord } from "../estimates.types";
import { formatEstimateMoney } from "../estimates.utils";

export function EstimateMetrics({
  records,
  pipeline,
}: {
  records?: readonly EstimateRecord[];
  pipeline?: number;
}) {
  const metrics = [
    {
      label: "Total Estimates",
      value: records?.length,
      icon: FileText,
      color: "text-primary",
    },
    {
      label: "Awaiting Response",
      value: records?.filter(
        ({ status }) => status === "sent" || status === "viewed",
      ).length,
      icon: Send,
      color: "text-amber-400 [.theme-light_&]:text-amber-700",
    },
    {
      label: "Accepted",
      value: records?.filter(({ status }) => status === "accepted").length,
      icon: CheckCircle2,
      color: "text-emerald-400 [.theme-light_&]:text-emerald-700",
    },
    {
      label: "Pipeline Value",
      value: pipeline === undefined ? undefined : formatEstimateMoney(pipeline),
      icon: DollarSign,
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
