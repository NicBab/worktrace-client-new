import { Download } from "lucide-react";
import { Panel } from "@/components/ui/ReportEditorUI";
import { downloadCsv } from "@/lib/download-csv";
import { formatCurrency } from "@/lib/format-currency";
import { summarizePreviewSubscription } from "../subscription-plans";
import type { SubscriptionPagePreview } from "../subscription.types";

function UsageMeter({
  label,
  used,
  limit,
  display,
}: {
  label: string;
  used: number;
  limit: number;
  display: string;
}) {
  const percent =
    limit > 0 ? Math.min(100, Math.max(0, (used / limit) * 100)) : 0;
  return (
    <div className="space-y-1">
      <div className="flex justify-between gap-2 text-xs">
        <span className="text-muted-foreground">{label}</span>
        <span>{display}</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        className="h-1.5 overflow-hidden rounded-full bg-muted"
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

export function SubscriptionUsageBilling({
  value,
}: {
  value: SubscriptionPagePreview;
}) {
  const { plan, unlimited, monthlyTotal } = summarizePreviewSubscription(value);
  function exportPreview() {
    downloadCsv("subscription-billing-preview.csv", [
      ["Record", "Value"],
      [
        "Data type",
        "Development preview — not an actual invoice or subscription",
      ],
      ["Plan", plan.name],
      ["Monthly subscription (USD)", monthlyTotal],
      ["Billing contact", value.billingContact],
      ["Payment method", "Not configured"],
      ["Invoice history", "Not connected"],
    ]);
  }
  return (
    <div className="grid gap-4 xl:grid-cols-2">
      <Panel title="Usage summary">
        <div className="space-y-3 p-4">
          <UsageMeter
            label="Active users"
            used={value.activeUsers}
            limit={plan.includedUsers}
            display={`${value.activeUsers} / ${unlimited ? "Unlimited" : plan.includedUsers}`}
          />
          <UsageMeter
            label="Work orders this month"
            used={value.workOrders}
            limit={value.workOrderLimit}
            display={`${value.workOrders} / ${value.workOrderLimit}`}
          />
          <UsageMeter
            label="Storage"
            used={value.storageGb}
            limit={value.storageLimitGb}
            display={`${value.storageGb} GB / ${value.storageLimitGb} GB`}
          />
        </div>
      </Panel>
      <section className="wt-surface overflow-hidden">
        <header className="flex items-center justify-between gap-2 border-b border-border px-4 py-3">
          <h3 className="text-sm font-medium">Billing</h3>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs hover:bg-accent wt-focus-ring"
            onClick={exportPreview}
          >
            <Download className="size-3.5" /> Export
          </button>
        </header>
        <div className="space-y-3 p-4 text-sm">
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-muted-foreground">Monthly subscription</span>
            <span>{formatCurrency(monthlyTotal)}/mo</span>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-muted-foreground">Billing contact</span>
            <span className="break-all">{value.billingContact}</span>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
            <span className="text-muted-foreground">Payment method</span>
            <span className="text-muted-foreground italic">Not configured</span>
          </div>
          <p className="rounded-lg border border-dashed border-border p-4 text-center text-xs text-muted-foreground">
            Invoice history will appear here once billing is connected (Stripe).
          </p>
        </div>
      </section>
    </div>
  );
}
