import { DotBadge, type DotBadgeTone } from "@/components/ui/DotBadge";
import type {
  BillingCandidateStatus,
  BillingMethod,
} from "../billing-review.types";
import {
  billingMethodLabels,
  billingStatusLabels,
} from "../billing-review.utils";

const statusTones: Partial<Record<BillingCandidateStatus, DotBadgeTone>> = {
  ready_for_review: "cyan",
  in_review: "amber",
  approved_for_invoice: "emerald",
  held: "destructive",
  added_to_invoice: "emerald",
};
const methodTones: Partial<Record<BillingMethod, DotBadgeTone>> = {
  time_and_material: "blue",
  progress_billing: "primary",
  milestone: "amber",
};

export function BillingStatusBadge({
  status,
}: {
  status: BillingCandidateStatus;
}) {
  return (
    <DotBadge tone={statusTones[status]}>
      {billingStatusLabels[status]}
    </DotBadge>
  );
}

export function BillingMethodBadge({ method }: { method: BillingMethod }) {
  return (
    <DotBadge tone={methodTones[method]}>
      {billingMethodLabels[method]}
    </DotBadge>
  );
}
