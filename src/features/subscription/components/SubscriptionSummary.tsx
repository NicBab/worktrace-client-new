import { AlertTriangle } from "lucide-react";
import type { ReactNode } from "react";
import { formatCurrency } from "@/lib/format-currency";
import type { SubscriptionPreview } from "../subscription.types";
import { summarizePreviewSubscription } from "../subscription-plans";

export function SubscriptionSummary({
  value,
  subtitle = "Included users, active users, additional charges, and total monthly cost.",
  action,
}: {
  value: SubscriptionPreview;
  subtitle?: string;
  action?: ReactNode;
}) {
  const {
    plan,
    activeUsers,
    availableSeats,
    additionalUsers,
    additionalCost,
    monthlyTotal,
    unlimited,
  } = summarizePreviewSubscription(value);
  const stats = [
    {
      label: "Current subscription",
      value: plan.name,
      hint: formatCurrency(plan.price) + "/mo base",
      highlight: true,
    },
    {
      label: "Included users",
      value: plan.includedUsers,
      hint: "covered by plan price",
    },
    {
      label: "Active users",
      value: activeUsers,
      hint:
        activeUsers > plan.includedUsers
          ? `${activeUsers - plan.includedUsers} over included`
          : `${availableSeats} included seats open`,
    },
    {
      label: "Available seats",
      value: unlimited ? "Unlimited" : availableSeats,
      hint: unlimited
        ? "add users anytime"
        : availableSeats === 0
          ? "at capacity"
          : "seats remaining",
    },
    {
      label: "Additional user charges",
      value: additionalUsers
        ? `${additionalUsers} × ${formatCurrency(plan.additionalUserPrice ?? 0)}`
        : "None",
      hint: additionalUsers
        ? formatCurrency(additionalCost) + "/month"
        : unlimited
          ? `Only above ${plan.includedUsers} users`
          : "Not available on this plan",
    },
    {
      label: "Total monthly cost",
      value: formatCurrency(monthlyTotal) + "/mo",
      hint: "billed monthly",
      highlight: true,
    },
  ];
  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div className="space-y-1">
          <h2 className="text-sm font-medium">Subscription &amp; seats</h2>
          <p className="text-xs text-muted-foreground">{subtitle}</p>
        </div>
        {action}
      </header>
      <div className="space-y-3 p-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className={`rounded-lg border p-3 ${stat.highlight ? "border-primary/40 bg-primary/5" : "border-border bg-muted/20"}`}
            >
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">
                {stat.label}
              </p>
              <p className="mt-1 break-words text-sm font-semibold">
                {stat.value}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {stat.hint}
              </p>
            </div>
          ))}
        </div>
        {!unlimited && availableSeats === 0 && (
          <div className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/5 p-3">
            <AlertTriangle className="size-4 shrink-0 text-amber-500" />
            <p className="text-xs">
              All {plan.includedUsers} included seats on {plan.name} are in use.
              A plan upgrade is required to add more users.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
