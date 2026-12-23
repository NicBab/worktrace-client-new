import type { PlanKey, SubscriptionPreview } from "./company-settings.types";

export interface PreviewPlan {
  key: PlanKey;
  name: string;
  price: number;
  includedUsers: number;
  additionalUserPrice: number | null;
}

// Display-only plan specifications; billing and seat enforcement remain server-owned.
const plansByKey: Record<PlanKey, PreviewPlan> = {
  starter: {
    key: "starter",
    name: "Starter",
    price: 99,
    includedUsers: 2,
    additionalUserPrice: null,
  },
  business: {
    key: "business",
    name: "Business",
    price: 189,
    includedUsers: 5,
    additionalUserPrice: null,
  },
  pro: {
    key: "pro",
    name: "Pro",
    price: 299,
    includedUsers: 10,
    additionalUserPrice: null,
  },
  enterprise: {
    key: "enterprise",
    name: "Enterprise",
    price: 499,
    includedUsers: 15,
    additionalUserPrice: 15,
  },
};
export const previewPlans = Object.values(plansByKey);

export function summarizePreviewSubscription(value: SubscriptionPreview) {
  const plan = plansByKey[value.plan];
  const availableSeats = Math.max(0, plan.includedUsers - value.activeUsers);
  const additionalUsers =
    plan.additionalUserPrice === null
      ? 0
      : Math.max(0, value.activeUsers - plan.includedUsers);
  const additionalCost = additionalUsers * (plan.additionalUserPrice ?? 0);
  return {
    plan,
    activeUsers: value.activeUsers,
    availableSeats,
    additionalUsers,
    additionalCost,
    monthlyTotal: plan.price + additionalCost,
    unlimited: plan.additionalUserPrice !== null,
  };
}
