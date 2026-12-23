import type {
  CompanySettingsPreview,
  CompanySettingsTab,
} from "./company-settings.types";

export function validateCompanySettings(
  settings: CompanySettingsPreview,
): { tab: CompanySettingsTab; message: string } | null {
  const { general, operational } = settings;
  if (!general.companyName.trim())
    return { tab: "general", message: "Enter a company name." };
  if (
    general.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(general.email.trim())
  )
    return { tab: "general", message: "Enter a valid email address." };
  if (general.website.trim()) {
    try {
      const url = new URL(general.website.trim());
      if (!["http:", "https:"].includes(url.protocol)) throw new Error();
    } catch {
      return {
        tab: "general",
        message: "Enter a valid HTTP or HTTPS website address.",
      };
    }
  }
  if (
    ![operational.workdayStart, operational.workdayEnd].every((value) =>
      /^([01]\d|2[0-3]):[0-5]\d$/.test(value),
    )
  )
    return {
      tab: "operational",
      message: "Enter valid workday start and end times.",
    };
  return null;
}
