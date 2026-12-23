import { CompanySettingsView } from "./CompanySettingsView";

export async function CompanySettingsWorkspace() {
  if (
    process.env.NODE_ENV === "development" &&
    process.env.NEXT_PUBLIC_COMPANY_SETTINGS_PREVIEW === "true"
  ) {
    const { companySettingsPreview } =
      await import("@/fixtures/company-settings-preview");
    return <CompanySettingsView previewData={companySettingsPreview} />;
  }
  return <CompanySettingsView />;
}
