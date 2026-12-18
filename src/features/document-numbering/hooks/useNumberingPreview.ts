"use client";
import { useState } from "react";
import type {
  EmployeeNumberingType,
  NumberingConvention,
  NumberingPreview,
} from "@/features/document-numbering/document-numbering.types";

export const numberingTypes = [
  { key: "dlr", label: "Daily Labor Reports", prefix: "DLR" },
  { key: "jsa", label: "Safety Reports", prefix: "JSA" },
  { key: "timesheet", label: "Timesheets", prefix: "TS" },
  { key: "purchase_order", label: "Purchase Orders", prefix: "PO" },
  { key: "expense", label: "Expenses", prefix: "EXP" },
] as const;

export const numberingTokens = [
  "{prefix}",
  "{initials}",
  "{yy}",
  "{yyyy}",
  "{mm}",
  "{type}",
  "{seq}",
  "{suffix}",
] as const;

export function defaultConvention(
  type: EmployeeNumberingType,
  initials: string,
): NumberingConvention {
  const definition = numberingTypes.find((item) => item.key === type);
  return {
    template: type === "expense" ? "{prefix}-{seq}" : "{prefix}-{yyyy}-{seq}",
    prefix: definition?.prefix ?? "",
    typeCode: "",
    initials,
    suffix: "",
    startAt: 1,
    next: 1,
    digits: 5,
    autoSequence: true,
    annualReset: false,
  };
}

export function previewNumber(
  config: NumberingConvention,
  today = new Date(),
): string {
  const year = String(today.getFullYear());
  const values: Record<string, string> = {
    prefix: config.prefix,
    initials: config.initials,
    yy: year.slice(-2),
    yyyy: year,
    mm: String(today.getMonth() + 1).padStart(2, "0"),
    type: config.typeCode,
    seq: String(Math.max(1, config.next || 1)).padStart(
      Math.min(12, Math.max(1, config.digits || 1)),
      "0",
    ),
    suffix: config.suffix,
  };
  const result = config.template.replace(
    /\{(prefix|initials|yy|yyyy|mm|type|seq|suffix)\}/g,
    (_, token: string) => values[token],
  );
  return config.template.includes("{seq}")
    ? result
    : [result, values.seq].filter(Boolean).join("-");
}

export function useNumberingPreview(initials: string) {
  const [overrides, setOverrides] = useState<
    Partial<Record<EmployeeNumberingType, NumberingPreview>>
  >({});
  function get(type: EmployeeNumberingType): NumberingPreview {
    return (
      overrides[type] ?? {
        useCompany: true,
        convention: defaultConvention(type, initials),
      }
    );
  }
  function save(type: EmployeeNumberingType, value: NumberingPreview) {
    setOverrides((previous) => ({ ...previous, [type]: value }));
  }
  return { get, save };
}
