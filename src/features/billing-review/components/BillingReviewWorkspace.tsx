import { BillingReviewView } from "./BillingReviewView";

export async function BillingReviewWorkspace() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FINANCIAL_PREVIEW === "true"
  ) {
    const { billingReviewPreviewRecords } =
      await import("@/fixtures/billing-review-preview");
    return <BillingReviewView records={billingReviewPreviewRecords} preview />;
  }
  return <BillingReviewView />;
}
