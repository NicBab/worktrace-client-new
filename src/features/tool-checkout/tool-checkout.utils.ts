import { dateKey, formatDateLabel } from "@/lib/date";
import type {
  AvailableTool,
  ToolCheckoutRecord,
  ToolCheckoutStatus,
  ToolReturnCondition,
} from "./tool-checkout.types";

export const toolCheckoutStatusLabels: Record<ToolCheckoutStatus, string> = {
  checked_out: "Checked Out",
  returned: "Returned",
  lost: "Lost",
  damaged: "Damaged",
};

export const toolReturnConditionLabels: Record<ToolReturnCondition, string> = {
  good: "Good",
  fair: "Fair",
  damaged: "Damaged",
  lost: "Lost",
};

const calendarDate = /^\d{4}-\d{2}-\d{2}$/;

export function isToolCheckoutOverdue(
  checkout: ToolCheckoutRecord,
  asOf?: string,
): boolean {
  if (checkout.status !== "checked_out" || !checkout.expectedReturnAt || !asOf) {
    return false;
  }

  const now = new Date(calendarDate.test(asOf) ? `${asOf}T00:00:00` : asOf);
  if (!Number.isFinite(now.getTime())) return false;

  // A calendar-only due date is due through the end of that local day.
  return calendarDate.test(checkout.expectedReturnAt)
    ? checkout.expectedReturnAt < dateKey(now)
    : new Date(checkout.expectedReturnAt).getTime() < now.getTime();
}

export function availableCheckoutTools(
  tools: readonly AvailableTool[],
  checkouts: readonly ToolCheckoutRecord[],
): AvailableTool[] {
  const unavailable = new Set(
    checkouts
      .filter((checkout) => checkout.status === "checked_out")
      .map((checkout) => checkout.assetNumber),
  );
  return tools.filter(
    (tool) => tool.category === "tool" && !unavailable.has(tool.assetNumber),
  );
}

export function formatCheckoutDetailDate(value?: string): string {
  if (!value) return "—";
  const dateOptions = {
    month: "numeric",
    day: "numeric",
    year: "numeric",
  } as const;
  return formatDateLabel(
    value,
    calendarDate.test(value)
      ? dateOptions
      : {
          ...dateOptions,
          hour: "numeric",
          minute: "2-digit",
          second: "2-digit",
        },
  );
}
