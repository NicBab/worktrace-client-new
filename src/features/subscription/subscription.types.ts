export type PlanKey = "starter" | "business" | "pro" | "enterprise";
export interface SubscriptionPreview {
  plan: PlanKey;
  activeUsers: number;
}
export interface SubscriptionPagePreview extends SubscriptionPreview {
  status: "active" | "trialing";
  workOrders: number;
  workOrderLimit: number;
  storageGb: number;
  storageLimitGb: number;
  billingContact: string;
}
