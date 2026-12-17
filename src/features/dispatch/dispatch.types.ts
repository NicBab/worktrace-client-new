import {
  statuses,
  type WorkOrder,
} from "@/features/work-orders/work-orders.types";
export type DispatchOrder = WorkOrder & {
  assignedMemberNames?: string[];
  scheduledEndAt?: string;
  latitude?: number;
  longitude?: number;
  warnings?: number;
};
export const lanes = (Object.keys(statuses) as WorkOrder["status"][]).filter(
  (s) => !["draft", "completed", "cancelled"].includes(s),
);
export const dateLabel = (value: string) =>
  value
    ? new Date(value).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "Unscheduled";
export const timeLabel = (value: string) =>
  value
    ? new Date(value).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
      })
    : "";
export const surface = "rounded-xl border border-border bg-card";
export const control =
  "inline-flex h-9 items-center justify-center gap-1.5 rounded-md border border-border px-3 text-sm hover:bg-accent";
