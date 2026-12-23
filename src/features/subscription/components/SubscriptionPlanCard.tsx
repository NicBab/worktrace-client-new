import { ArrowDownRight, ArrowUpRight, Check, Users } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { recordOutline } from "@/components/ui/RecordPanel";
import { formatCurrency } from "@/lib/format-currency";
import { planFitsHeadcount, type PreviewPlan } from "../subscription-plans";

export function SubscriptionPlanCard({
  plan,
  current,
  activeUsers,
  onSelect,
}: {
  plan: PreviewPlan;
  current: PreviewPlan;
  activeUsers: number;
  onSelect: () => void;
}) {
  const selected = plan.key === current.key;
  const upgrade = plan.price > current.price;
  const fits = planFitsHeadcount(plan, activeUsers);
  return (
    <article
      className={`wt-surface flex min-w-0 flex-col gap-4 p-5 ${selected ? "ring-1 ring-primary border-primary" : ""}`}
    >
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-semibold">{plan.name}</h3>
        {selected && (
          <span className="rounded-md bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
            Current
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-semibold tracking-tight">
          {formatCurrency(plan.price)}
          <span className="ml-1 text-xs font-normal text-muted-foreground">
            /mo
          </span>
        </p>
        <p className="mt-2 flex items-center gap-1.5 text-xs">
          <Users className="size-4 text-primary" aria-hidden="true" />
          {plan.includedUsers} users included
        </p>
        {plan.additionalUserPrice !== null && (
          <p className="mt-1 text-xs text-muted-foreground">
            + {formatCurrency(plan.additionalUserPrice)}/user/mo beyond{" "}
            {plan.includedUsers}
          </p>
        )}
        <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
          {plan.description}
        </p>
      </div>
      <ul className="space-y-2 text-xs">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2">
            <Check
              className="mt-0.5 size-3.5 shrink-0 text-primary"
              aria-hidden="true"
            />
            {feature}
          </li>
        ))}
      </ul>
      <div className="mt-auto space-y-3 pt-2">
        {!fits && (
          <p className="text-xs leading-relaxed text-amber-500">
            Includes fewer users than your {activeUsers} active users.
          </p>
        )}
        {selected ? (
          <button
            type="button"
            disabled
            className={recordOutline + " w-full text-xs"}
          >
            Current plan
          </button>
        ) : (
          <Button className="w-full gap-1.5 text-xs" onClick={onSelect}>
            {upgrade ? (
              <>
                Upgrade <ArrowUpRight className="size-3.5" />
              </>
            ) : (
              <>
                Downgrade <ArrowDownRight className="size-3.5" />
              </>
            )}
          </Button>
        )}
      </div>
    </article>
  );
}
