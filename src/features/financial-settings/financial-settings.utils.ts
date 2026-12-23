import type {
  FinancialSettingsPreview,
  FinancialSettingsTab,
  NumberValue,
} from "./financial-settings.types";

function validNumber(
  value: NumberValue,
  min: number,
  max: number,
  integer = false,
) {
  return (
    value !== "" &&
    Number.isFinite(value) &&
    value >= min &&
    value <= max &&
    (!integer || Number.isInteger(value))
  );
}

export function validateSettings(
  settings: FinancialSettingsPreview,
): { tab: FinancialSettingsTab; message: string } | null {
  const { general } = settings;
  if (
    !/^[A-Z]{3}$/.test(general.currency.trim().toUpperCase()) ||
    !validNumber(general.fiscalYearStartMonth, 1, 12, true) ||
    !validNumber(general.estimateExpiration, 0, 36500, true) ||
    !validNumber(general.marginThreshold, 0, 100)
  ) {
    return {
      tab: "general",
      message:
        "Enter a three-letter currency code, a fiscal month from 1 to 12, a valid expiration in days, and a percentage from 0 to 100.",
    };
  }
  // Billing and approval validation is deferred with those panels.
  /*
  const { billing, approvals } = settings;
  if (
    !validNumber(billing.laborRounding, 0, 1440, true) ||
    !validNumber(billing.minimumBillable, 0, 1440, true)
  ) {
    return {
      tab: "billing",
      message: "Enter whole minutes between 0 and 1440.",
    };
  }
  if (
    !validNumber(approvals.estimateThreshold, 0, Number.MAX_SAFE_INTEGER) ||
    !validNumber(approvals.creditMemoThreshold, 0, Number.MAX_SAFE_INTEGER) ||
    !validNumber(approvals.invoiceDiscountThreshold, 0, 100)
  ) {
    return {
      tab: "approvals",
      message:
        "Enter nonnegative approval amounts and a discount percentage from 0 to 100.",
    };
  }
  */
  return null;
}
