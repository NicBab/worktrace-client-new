export interface ReportJob {
  id: string;
  number: string;
  name: string;
  customer: string;
  site: string;
  kind: "Work Order" | "Project";
}

export interface LaborReport {
  id: string;
  number: string;
  job: ReportJob;
  date: string;
  employee: string;
  status: string;
  hours: number;
  crew: number;
}

export const field =
  "h-9 w-full min-w-0 rounded-md border border-border bg-background px-3 text-sm outline-none focus:border-primary";
export const outline =
  "inline-flex h-9 items-center justify-center gap-2 rounded-md border border-border px-3 text-xs hover:bg-accent disabled:opacity-50";
export const primary =
  "inline-flex h-9 items-center justify-center gap-2 rounded-md bg-primary px-3 text-xs text-primary-foreground disabled:opacity-50";
export const panel = "rounded-xl border border-border bg-card";
