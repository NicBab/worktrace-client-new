"use client";

import { useState } from "react";
import { ArrowUpRight, CreditCard, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { PageHeader } from "@/components/ui/PageHeader";
import { recordOutline } from "@/components/ui/RecordPanel";
import { EmptyState, SectionCard } from "@/components/ui/WorkspaceTable";
import { formatCurrency } from "@/lib/format-currency";
import { useAppSelector } from "@/store/hooks";
import {
  planFitsHeadcount,
  previewPlans,
  summarizePreviewSubscription,
  type PreviewPlan,
} from "../subscription-plans";
import type { SubscriptionPagePreview } from "../subscription.types";
import { SubscriptionSummary } from "./SubscriptionSummary";
import { SubscriptionPlanCard } from "./SubscriptionPlanCard";
import { SubscriptionPlanDialog } from "./SubscriptionPlanDialog";
import { SubscriptionUsageBilling } from "./SubscriptionUsageBilling";

export function SubscriptionView({
  previewData,
}: {
  previewData?: SubscriptionPagePreview;
}) {
  const organizationId = useAppSelector(
    (state) => state.workspace.activeOrganizationId,
  );
  return (
    <SubscriptionBoard
      key={organizationId}
      initial={organizationId ? previewData : undefined}
    />
  );
}

function SubscriptionBoard({ initial }: { initial?: SubscriptionPagePreview }) {
  const [value, setValue] = useState(initial);
  const [target, setTarget] = useState<PreviewPlan>();
  const [cancelOpen, setCancelOpen] = useState(false);
  const [message, setMessage] = useState("");

  function confirmPlan() {
    if (!value || !target || !planFitsHeadcount(target, value.activeUsers))
      return;
    setValue({ ...value, plan: target.key });
    setMessage(
      `Preview plan changed to ${target.name}. No subscription or billing changes were made.`,
    );
    setTarget(undefined);
  }

  const summary = value ? summarizePreviewSubscription(value) : undefined;
  return (
    <section className="space-y-5">
      <PageHeader
        title="Subscription"
        description="Manage your plan, seats, billing, and feature entitlements."
        breadcrumbs={["Administration", "Subscription"]}
        icon={<CreditCard className="size-4" />}
      />
      {value && summary ? (
        <>
          <p role="status" className="text-xs text-muted-foreground">
            Development preview · planned entitlements and example usage only.
            No plan changes or charges occur. {message}
          </p>
          <section className="wt-surface flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid size-12 shrink-0 place-items-center rounded-xl border border-primary/20 bg-primary/10 text-primary">
                <Sparkles className="size-5" />
              </span>
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-semibold">{summary.plan.name}</h2>
                  <span className="rounded-md border border-border px-2 py-0.5 text-xs">
                    {value.status === "active" ? "Active" : "Trialing"}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground">
                  {formatCurrency(summary.monthlyTotal)}/month ·{" "}
                  {summary.plan.includedUsers} users included ·{" "}
                  {summary.plan.description}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                className={recordOutline + " text-xs"}
                onClick={() => setCancelOpen(true)}
              >
                Cancel
              </button>
              <Button
                className="gap-1.5 text-xs"
                onClick={() => {
                  const heading = document.getElementById(
                    "subscription-plan-comparison",
                  );
                  heading?.focus({ preventScroll: true });
                  heading?.scrollIntoView({ block: "start" });
                }}
              >
                Change plan <ArrowUpRight className="size-3.5" />
              </Button>
            </div>
          </section>
          <SubscriptionSummary value={value} />
          <section
            className="space-y-3"
            aria-labelledby="subscription-plan-comparison"
          >
            <h2
              id="subscription-plan-comparison"
              tabIndex={-1}
              className="text-sm font-medium"
            >
              Plan comparison
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {previewPlans.map((plan) => (
                <SubscriptionPlanCard
                  key={plan.key}
                  plan={plan}
                  current={summary.plan}
                  activeUsers={value.activeUsers}
                  onSelect={() => setTarget(plan)}
                />
              ))}
            </div>
          </section>
          <SubscriptionUsageBilling value={value} />
          {target && (
            <SubscriptionPlanDialog
              value={value}
              target={target}
              onClose={() => setTarget(undefined)}
              onConfirm={confirmPlan}
            />
          )}
          {cancelOpen && (
            <FormDialog
              title="Cancel subscription"
              description="Subscription cancellation is not available in the development preview."
              onClose={() => setCancelOpen(false)}
              className="max-w-md"
            >
              <p className="mt-4 text-sm text-muted-foreground">
                No cancellation can be processed until billing is connected.
                Your actual subscription has not changed.
              </p>
              <div className="mt-5 flex justify-end">
                <Button
                  className="text-sm"
                  onClick={() => setCancelOpen(false)}
                >
                  Close
                </Button>
              </div>
            </FormDialog>
          )}
        </>
      ) : (
        <SectionCard>
          <EmptyState
            icon={CreditCard}
            title="Subscription is not connected yet."
            description="Plan, seat usage, and billing information will be available once the subscription service is connected."
          />
        </SectionCard>
      )}
    </section>
  );
}
