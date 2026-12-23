import { FinancialSettingsView } from "./FinancialSettingsView";

export async function FinancialSettingsWorkspace() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_FINANCIAL_PREVIEW === "true"
  ) {
    const { financialSettingsPreview } =
      await import("@/fixtures/financial-settings-preview");
    return <FinancialSettingsView previewData={financialSettingsPreview} />;
  }
  return <FinancialSettingsView />;
}
