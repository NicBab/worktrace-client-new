import { ExpensesView } from "./ExpensesView";

export async function ExpensesWorkspace() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FINANCIAL_PREVIEW === "true"
  ) {
    const { expensePreviewData } = await import("@/fixtures/expenses-preview");
    return <ExpensesView previewData={expensePreviewData} />;
  }
  return <ExpensesView />;
}
