import type { OrganizationNumberingType } from "@/features/document-numbering/document-numbering.types";
import type { CompanySettingsPreview } from "@/features/company-settings/company-settings.types";

import { subscriptionPreview } from "./subscription-preview";

const numberingDefinitions: readonly [
  OrganizationNumberingType,
  string,
  string,
  number,
  boolean,
][] = [
  ["project", "Projects", "PRJ", 4, true],
  ["work_order", "Work Orders", "WO", 5, true],
  ["estimate", "Estimates", "EST", 6, false],
  ["change_order", "Change Orders", "CO", 6, true],
  ["purchase_order", "Purchase Orders", "PO", 5, true],
  ["invoice", "Invoices", "INV", 6, false],
  ["credit_memo", "Credit Memos", "CM", 6, true],
  ["payment", "Payments", "PMT", 6, true],
  ["billing_batch", "Billing Batches", "BAT", 6, true],
  ["expense", "Expenses", "EXP", 5, false],
  ["dlr", "Daily Labor Reports", "DLR", 5, true],
  ["jsa", "Safety Reports", "JSA", 5, true],
  ["timesheet", "Timesheets", "TS", 5, true],
];

export const companySettingsPreview: CompanySettingsPreview = {
  numbering: numberingDefinitions.map(
    ([type, label, prefix, digits, year]) => ({
      type,
      label,
      allowEmployeeOverride: true,
      isCustom: type === "project",
      convention: {
        template:
          type === "project"
            ? "XT26"
            : year
              ? "{prefix}-{yyyy}-{seq}"
              : "{prefix}-{seq}",
        prefix,
        typeCode: "",
        initials: "",
        suffix: "",
        startAt: 1,
        next: 1,
        digits,
        autoSequence: true,
        annualReset: false,
      },
    }),
  ),
  general: {
    companyName: "Meridian Mechanical",
    industry: "Mechanical Contractor",
    phone: "(214) 555-0192",
    email: "ops@meridianmech.com",
    website: "https://meridianmech.com",
    address: "2840 Industrial Pkwy, Dallas, TX 75247",
  },
  regional: {
    timeZone: "America/Chicago",
    currency: "USD",
    dateFormat: "MMM d, yyyy",
    timeFormat: "12h",
    measurement: "imperial",
  },
  operational: {
    workdayStart: "07:00",
    workdayEnd: "17:00",
    requireCustomerSignature: true,
    requireSupervisorApproval: true,
  },
  branding: { logo: "", accentColor: "#3b82f6" },
  notifications: { email: true },
  subscription: subscriptionPreview,
};
