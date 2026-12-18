"use client";

import { useState } from "react";
import { dateKey } from "@/lib/date";
import type {
  PayrollDateRange,
  PayrollPreset,
} from "@/features/payroll/payroll.types";

function rangeFor(
  preset: Exclude<PayrollPreset, "custom">,
  today: Date,
): PayrollDateRange {
  if (preset === "this_month") {
    return {
      from: dateKey(new Date(today.getFullYear(), today.getMonth(), 1)),
      to: dateKey(new Date(today.getFullYear(), today.getMonth() + 1, 0)),
    };
  }
  // Display Sunday–Saturday reporting periods, matching the approved screenshots.
  const start = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() - today.getDay() - (preset === "last_week" ? 7 : 0),
  );
  const end = new Date(
    start.getFullYear(),
    start.getMonth(),
    start.getDate() + 6,
  );
  return { from: dateKey(start), to: dateKey(end) };
}

export function usePayrollPeriod() {
  const [preset, setPreset] = useState<PayrollPreset>("this_week");
  const [range, setRange] = useState<PayrollDateRange>(() =>
    rangeFor("this_week", new Date()),
  );

  function selectPreset(next: PayrollPreset) {
    setPreset(next);
    if (next !== "custom") setRange(rangeFor(next, new Date()));
  }

  function setDate(boundary: keyof PayrollDateRange, value: string) {
    setRange((previous) => ({ ...previous, [boundary]: value }));
  }

  return { preset, range, selectPreset, setDate };
}
