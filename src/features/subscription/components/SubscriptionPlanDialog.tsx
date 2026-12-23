import { Fragment } from "react";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { formatCurrency } from "@/lib/format-currency";
import {
  planFitsHeadcount,
  summarizePreviewSubscription,
  type PreviewPlan,
} from "../subscription-plans";
import type { SubscriptionPreview } from "../subscription.types";

export function SubscriptionPlanDialog({
  value,
  target,
  onClose,
  onConfirm,
}: {
  value: SubscriptionPreview;
  target: PreviewPlan;
  onClose: () => void;
  onConfirm: () => void;
}) {
  const current = summarizePreviewSubscription(value);
  const next = summarizePreviewSubscription({ ...value, plan: target.key });
  const fits = planFitsHeadcount(target, value.activeUsers);
  const difference = next.monthlyTotal - current.monthlyTotal;
  const upgrade = target.price > current.plan.price;
  return (
    <FormDialog
      title={`${upgrade ? "Upgrade" : "Downgrade"} to ${target.name}`}
      description="Review the example plan change. No actual subscription or charges will change."
      onClose={onClose}
      className="max-w-lg"
    >
      <div className="mt-5 space-y-4">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
          {[current, next].map((summary, index) => (
            <Fragment key={summary.plan.key}>
              {index === 1 && (
                <ArrowRight className="size-4 text-muted-foreground" />
              )}
              <div
                className={`rounded-lg border p-3 ${index === 1 ? "border-primary bg-primary/5" : "border-border"}`}
              >
                <p className="text-xs text-muted-foreground">
                  {index === 0 ? "Current plan" : "New plan"}
                </p>
                <p className="mt-1 font-medium">{summary.plan.name}</p>
                <p className="text-lg font-semibold">
                  {formatCurrency(summary.monthlyTotal)}
                  <span className="text-xs text-muted-foreground">/mo</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  {summary.plan.includedUsers} included
                  {summary.unlimited ? " · unlimited users" : ""}
                </p>
              </div>
            </Fragment>
          ))}
        </div>
        <div className="flex items-center justify-between gap-2 rounded-lg border border-border p-3 text-sm">
          <span className="text-muted-foreground">Monthly cost change</span>
          <span className="font-medium">
            {difference > 0 ? "+" : difference < 0 ? "−" : ""}
            {formatCurrency(Math.abs(difference))}/mo
          </span>
        </div>
        {!fits && (
          <div
            className="flex gap-2 rounded-lg border border-amber-500/40 bg-amber-500/5 p-3 text-xs"
            role="alert"
          >
            <AlertTriangle className="size-4 shrink-0 text-amber-500" />
            <span>
              {target.name} includes {target.includedUsers} users. Reduce your
              active users by {value.activeUsers - target.includedUsers} before
              downgrading.
            </span>
          </div>
        )}
        <div className="flex justify-end gap-2">
          <button type="button" className={recordOutline} onClick={onClose}>
            Cancel
          </button>
          <Button
            className="text-sm"
            disabled={!fits}
            onClick={() => {
              if (fits) onConfirm();
            }}
          >
            Confirm preview {upgrade ? "upgrade" : "downgrade"}
          </Button>
        </div>
      </div>
    </FormDialog>
  );
}
