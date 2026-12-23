import type { PlanKey, SubscriptionPreview } from "./subscription.types";

export interface PreviewPlan {
  key: PlanKey;
  name: string;
  price: number;
  includedUsers: number;
  additionalUserPrice: number | null;
  description: string;
  features: readonly string[];
}

// Display-only plan specifications; billing and seat enforcement remain server-owned.
const plansByKey: Record<PlanKey, PreviewPlan> = {
  starter: {
    key: "starter",
    description: "For small crews getting started with digital field tracking.",
    features: [
      "2 users included",
      "Work Orders & Dispatch",
      "Daily Labor Reports",
      "1 organization",
      "Email support",
    ],
    name: "Starter",
    price: 99,
    includedUsers: 2,
    additionalUserPrice: null,
  },
  business: {
    key: "business",
    description:
      "For growing field-service teams that need safety and reporting.",
    features: [
      "5 users included",
      "Everything in Starter",
      "Job Safety Analysis",
      "Inventory & Assets",
      "Customer portal",
      "Skills-based assignment",
      "Priority support",
    ],
    name: "Business",
    price: 189,
    includedUsers: 5,
    additionalUserPrice: null,
  },
  pro: {
    key: "pro",
    description: "For established contractors needing billing and analytics.",
    features: [
      "10 users included",
      "Everything in Business",
      "Billing & Invoicing",
      "Advanced Analytics",
      "Accounting integrations",
      "Document management",
      "Certification enforcement",
      "Dedicated success manager",
    ],
    name: "Pro",
    price: 299,
    includedUsers: 10,
    additionalUserPrice: null,
  },
  enterprise: {
    key: "enterprise",
    description:
      "For large organizations with multi-region and compliance needs.",
    features: [
      "15 users included",
      "Additional users $15/user/month",
      "Everything in Pro",
      "AI Copilot",
      "Multi-region dispatch",
      "Live location tracking",
      "Custom status workflows",
      "SSO & SCIM",
      "Custom integrations",
      "99.9% uptime SLA",
    ],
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

export function planFitsHeadcount(plan: PreviewPlan, activeUsers: number) {
  return plan.additionalUserPrice !== null || activeUsers <= plan.includedUsers;
}
