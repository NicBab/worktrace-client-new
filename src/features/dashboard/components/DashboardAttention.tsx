import Link from "next/link";
import { ArrowRight, AlertTriangle } from "lucide-react";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import { formatDateLabel } from "@/lib/date";
import type { DashboardApproval, DashboardConflict } from "../dashboard.types";

export function DashboardAttention({
  approvals,
  approvalCount,
  conflicts,
}: {
  approvals?: readonly DashboardApproval[];
  approvalCount?: number;
  conflicts?: readonly DashboardConflict[];
}) {
  return (
    <div className="min-w-0 space-y-4">
      <SectionCard
        title="Pending Approvals"
        description={`${approvalCount ?? approvals?.length ?? "—"} awaiting review`}
        actions={
          <Link
            href="/work-orders"
            className="inline-flex items-center gap-1 text-xs text-primary hover:underline wt-focus-ring"
          >
            View <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        }
      >
        <div className="space-y-2 px-4 py-4">
          {approvals?.length ? (
            approvals.map((approval) => (
              <Link
                href="/work-orders"
                key={approval.id}
                className="flex items-center gap-3 rounded-lg border border-border bg-muted/20 p-2.5 hover:border-primary/40 wt-focus-ring"
              >
                <span className="shrink-0 rounded-md bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-500">
                  {approval.kind === "signature" ? "Sign" : "Review"}
                </span>
                <div className="min-w-0">
                  <p className="break-words text-xs font-medium">
                    {approval.title}
                  </p>
                  <p className="mt-0.5 break-words text-xs text-muted-foreground">
                    {approval.workOrderNumber} ·{" "}
                    {formatDateLabel(approval.updatedAt)}
                  </p>
                </div>
              </Link>
            ))
          ) : (
            <p className="py-2 text-center text-xs text-muted-foreground">
              {approvals
                ? "No pending approvals."
                : "Business data not connected yet."}
            </p>
          )}
        </div>
      </SectionCard>
      <SectionCard
        title="Conflict Alerts"
        actions={
          <Link
            href="/dispatch"
            className="inline-flex items-center gap-1 text-xs text-primary hover:underline wt-focus-ring"
          >
            Dispatch <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        }
      >
        <div className="space-y-3 p-4">
          {conflicts?.length ? (
            conflicts.map((conflict) => (
              <div key={conflict.id} className="flex items-center gap-2.5">
                <AlertTriangle
                  className={`size-4 shrink-0 ${conflict.severity === "error" ? "text-rose-500" : "text-amber-500"}`}
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <p className="break-words text-xs">{conflict.message}</p>
                  <p className="mt-0.5 break-words text-xs text-muted-foreground">
                    {conflict.workOrderNumber} · {conflict.conflictType}
                  </p>
                </div>
              </div>
            ))
          ) : (
            <p className="py-2 text-center text-xs text-muted-foreground">
              {conflicts
                ? "No open conflicts."
                : "Business data not connected yet."}
            </p>
          )}
        </div>
      </SectionCard>
    </div>
  );
}
