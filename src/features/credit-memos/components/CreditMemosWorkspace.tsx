import { CreditMemosView } from "./CreditMemosView";

export async function CreditMemosWorkspace() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FINANCIAL_PREVIEW === "true"
  ) {
    const { creditMemoPreviewRecords } =
      await import("@/fixtures/credit-memos-preview");
    return <CreditMemosView records={creditMemoPreviewRecords} preview />;
  }
  return <CreditMemosView />;
}
