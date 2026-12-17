export const statuses = {
  draft: "Draft",
  planned: "Planned",
  planning: "Planning",
  active: "Active",
  on_hold: "On Hold",
  completed: "Completed",
  cancelled: "Cancelled",
  archived: "Archived",
} as const;
export type Project = {
  id: string;
  projectNumber: string;
  name: string;
  customerId: string;
  customerName: string;
  description: string;
  status: keyof typeof statuses;
  defaultPriority: string;
  projectManagerName: string;
  fieldSupervisorName: string;
  plannedStartAt: string;
  plannedEndAt: string;
  contractValue: number;
  customerPoNumber: string;
  scope: string;
  defaultWorkInstructions: string;
  siteSafetyNotes: string;
  progressPercent: number;
};
export const money = (n: number) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  });
export const date = (s: string) =>
  s
    ? new Date(s + "T12:00:00").toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";
export const primary =
  "inline-flex h-8 items-center justify-center gap-1.5 rounded-md bg-primary px-3 text-xs font-medium text-primary-foreground hover:bg-primary/90";
export const outline =
  "inline-flex h-8 items-center justify-center gap-1.5 rounded-md border border-border px-3 text-xs hover:bg-muted disabled:opacity-50";
export const field =
  "h-9 w-full rounded-lg border border-border bg-background px-3 text-sm";
