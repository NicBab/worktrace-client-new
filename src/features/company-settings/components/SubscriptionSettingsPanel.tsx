import { AlertTriangle, ArrowUpRight } from "lucide-react";
import { recordOutline } from "@/components/ui/RecordPanel";
import type { SubscriptionPreview } from "../company-settings.types";
import {
  previewPlans,
  summarizePreviewSubscription,
} from "../subscription-preview";

function formatMoney(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function SubscriptionSettingsPanel({
  value,
}: {
  value: SubscriptionPreview;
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
      hint: formatMoney(plan.price) + "/mo base",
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
        ? `${additionalUsers} × ${formatMoney(plan.additionalUserPrice ?? 0)}`
        : "None",
      hint: additionalUsers
        ? formatMoney(additionalCost) + "/month"
        : unlimited
          ? `Only above ${plan.includedUsers} users`
          : "Not available on this plan",
    },
    {
      label: "Total monthly cost",
      value: formatMoney(monthlyTotal) + "/mo",
      hint: "billed monthly",
      highlight: true,
    },
  ];
  return (
    <div className="space-y-4">
      <section className="wt-surface">
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
          <div className="space-y-1">
            <h2 className="text-sm font-medium">Subscription &amp; seats</h2>
            <p className="text-xs text-muted-foreground">
              Your current plan, seat capacity, and monthly subscription cost.
            </p>
          </div>
          <button
            type="button"
            className={recordOutline + " text-xs disabled:opacity-50"}
            disabled
            title="Subscription management is not connected yet"
          >
            Manage subscription <ArrowUpRight className="size-3.5" />
          </button>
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
                All {plan.includedUsers} included seats on {plan.name} are in
                use. A plan upgrade is required to add more users.
              </p>
            </div>
          )}
        </div>
      </section>
      <section className="wt-surface">
        <header className="space-y-1 border-b border-border px-4 py-3">
          <h2 className="text-sm font-medium">Plan capacity</h2>
          <p className="text-xs text-muted-foreground">
            Users included in each WorkTraceOS plan.
          </p>
        </header>
        <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-4">
          {previewPlans.map((item) => (
            <div
              key={item.key}
              className={`rounded-lg border p-3 ${item.key === plan.key ? "border-primary/40 bg-primary/5" : "border-border bg-muted/20"}`}
            >
              <div className="flex justify-between gap-2">
                <p className="text-sm font-medium">{item.name}</p>
                {item.key === plan.key && (
                  <span className="text-[10px] uppercase tracking-wide text-primary">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-1 text-lg font-semibold">
                {formatMoney(item.price)}
                <span className="text-[11px] font-normal text-muted-foreground">
                  /mo
                </span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {item.includedUsers} users included
              </p>
              {item.additionalUserPrice !== null && (
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  Unlimited users · +{formatMoney(item.additionalUserPrice)}
                  /additional user/mo
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
