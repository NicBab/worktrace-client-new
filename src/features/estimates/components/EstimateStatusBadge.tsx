import type { EstimateStatus } from "../estimates.types";
import { estimateStatusLabels } from "../estimates.utils";

export function EstimateStatusBadge({ status }: { status: EstimateStatus }) {
  const color =
    status === "accepted" || status === "converted"
      ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 [.theme-light_&]:text-emerald-700"
      : ["sent", "viewed"].includes(status)
        ? "border-blue-500/20 bg-blue-500/10 text-blue-400 [.theme-light_&]:text-blue-700"
        : ["internal_review", "changes_requested", "expired"].includes(status)
          ? "border-amber-500/20 bg-amber-500/10 text-amber-400 [.theme-light_&]:text-amber-700"
          : status === "rejected"
            ? "border-destructive/20 bg-destructive/10 text-destructive"
            : status === "approved_for_sending"
              ? "border-primary/20 bg-primary/10 text-primary"
              : "border-border bg-muted/40 text-muted-foreground";

  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium ${color}`}
    >
      <span className="size-1.5 rounded-full bg-current opacity-80" />
      {estimateStatusLabels[status]}
    </span>
  );
}
