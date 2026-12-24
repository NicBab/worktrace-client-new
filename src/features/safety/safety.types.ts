import type { ReportReviewHistoryEntry } from "@/features/reports/report-review.types";

export interface SafetyJob {
  id: string;
  number: string;
  name: string;
  customer: string;
  site: string;
  kind: "Work Order" | "Project";
}

export interface SafetyReport {
  id: string;
  number: string;
  job: SafetyJob;
  date: string;
  employee: string;
  status: string;
  approvalHistory?: readonly ReportReviewHistoryEntry[];
  description: string;
  scope: string;
  weather: string;
  temperature: string;
  wind: string;
  conditions: string;
  risk?: string;
  critical?: boolean;
  pendingSignature?: boolean;
  version: number;
  steps: { id: string; description: string; role: string; controls: string }[];
  hazards: {
    id: string;
    name: string;
    description: string;
    initial: number;
    initialBand: string;
    residual: number;
    residualBand: string;
  }[];
  acknowledgments: { id: string; name: string; date: string }[];
}

export const field =
  "h-9 w-full min-w-0 rounded-md border border-border bg-background px-3 text-sm outline-none focus:border-primary";
export const outline =
  "inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-md border border-border px-3 text-xs hover:bg-accent disabled:opacity-50";
export const primary =
  "inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-3 text-xs text-primary-foreground disabled:opacity-50";
export const panel = "rounded-xl border border-border bg-card";
