import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { recordOutline } from "@/components/ui/RecordPanel";
import { formatCurrency } from "@/lib/format-currency";
import type { SubscriptionPreview } from "@/features/subscription/subscription.types";
import { previewPlans } from "@/features/subscription/subscription-plans";
import { SubscriptionSummary } from "@/features/subscription/components/SubscriptionSummary";

export function SubscriptionSettingsPanel({
  value,
}: {
  value: SubscriptionPreview;
}) {
  return (
    <div className="space-y-4">
      <SubscriptionSummary
        value={value}
        subtitle="Your current plan, seat capacity, and monthly subscription cost."
        action={
          <Link
            href="/admin/subscription"
            className={recordOutline + " text-xs"}
          >
            Manage subscription <ArrowUpRight className="size-3.5" />
          </Link>
        }
      />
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
              className={`rounded-lg border p-3 ${item.key === value.plan ? "border-primary/40 bg-primary/5" : "border-border bg-muted/20"}`}
            >
              <div className="flex justify-between gap-2">
                <p className="text-sm font-medium">{item.name}</p>
                {item.key === value.plan && (
                  <span className="text-[10px] uppercase tracking-wide text-primary">
                    Current
                  </span>
                )}
              </div>
              <p className="mt-1 text-lg font-semibold">
                {formatCurrency(item.price)}
                <span className="text-[11px] font-normal text-muted-foreground">
                  /mo
                </span>
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                {item.includedUsers} users included
              </p>
              {item.additionalUserPrice !== null && (
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  Unlimited users · +{formatCurrency(item.additionalUserPrice)}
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
