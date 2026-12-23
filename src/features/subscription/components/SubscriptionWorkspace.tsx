import { SubscriptionView } from "./SubscriptionView";

export async function SubscriptionWorkspace() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_SUBSCRIPTION_PREVIEW === "true"
  ) {
    const { subscriptionPreview } =
      await import("@/fixtures/subscription-preview");
    return <SubscriptionView previewData={subscriptionPreview} />;
  }
  return <SubscriptionView />;
}
