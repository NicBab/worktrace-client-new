import type { ReportReviewHistoryEntry } from "@/features/reports/report-review.types";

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
  approvalHistory?: readonly ReportReviewHistoryEntry[];
  hours: number;
  crew: number;
  detail?: DlrDetail;
}

export const field =
  "h-9 w-full min-w-0 rounded-md border border-border bg-background px-3 text-sm outline-none focus:border-primary";
export const outline =
  "inline-flex h-9 items-center justify-center gap-2 rounded-md border border-border px-3 text-xs hover:bg-accent disabled:opacity-50";
export const primary =
  "inline-flex h-9 items-center justify-center gap-2 rounded-md bg-primary px-3 text-xs text-primary-foreground disabled:opacity-50";
export const panel = "rounded-xl border border-border bg-card";

export const workFields = [
  "Work Summary",
  "Progress Notes",
  "Tasks Completed",
  "Tasks Remaining",
  "Issues Discovered",
  "Next Planned Activity",
  "Customer-Visible Notes",
  "Internal Notes",
] as const;
export type DlrEmployee = {
  id: string;
  name: string;
  jobCode: string;
  rate: number;
  perDiemRate: number;
};
export type DlrLaborEntry = { employeeId: string; hours: number };
export type DlrLineItem = { id: string; description: string; value: number };
export type DlrDetail = {
  description: string;
  work: Partial<Record<(typeof workFields)[number], string>>;
  labor: DlrLaborEntry[];
  materials: DlrLineItem[];
  equipment: DlrLineItem[];
  delays: DlrLineItem[];
  expenses: DlrLineItem[];
  miles: number;
  mileageRate: number;
  perDiemDays: Record<string, number>;
};
export function emptyDlrDetail(): DlrDetail {
  return {
    description: "",
    work: {},
    labor: [],
    materials: [],
    equipment: [],
    delays: [],
    expenses: [],
    miles: 0,
    mileageRate: 0,
    perDiemDays: {},
  };
}
export function nonnegative(value: number) {
  return Number.isFinite(value) ? Math.max(0, value) : 0;
}
const cents = (n: number) => Math.round(n * 100) / 100;
export function reportTotals(
  detail: DlrDetail,
  employees: readonly DlrEmployee[],
) {
  const hours = detail.labor.reduce((sum, entry) => sum + entry.hours, 0);
  const crew = new Set(detail.labor.map((entry) => entry.employeeId));
  const labor = cents(
    detail.labor.reduce(
      (sum, entry) =>
        sum +
        cents(
          entry.hours *
            (employees.find((e) => e.id === entry.employeeId)?.rate ?? 0),
        ),
      0,
    ),
  );
  const mileage = cents(detail.miles * detail.mileageRate);
  const days = [...crew].reduce(
    (sum, id) => sum + (detail.perDiemDays[id] ?? 0),
    0,
  );
  const perDiem = cents(
    [...crew].reduce(
      (sum, id) =>
        sum +
        cents(
          (detail.perDiemDays[id] ?? 0) *
            (employees.find((e) => e.id === id)?.perDiemRate ?? 0),
        ),
      0,
    ),
  );
  const expenses = cents(
    detail.expenses.reduce((sum, entry) => sum + cents(entry.value), 0),
  );
  const delay = detail.delays.reduce((sum, entry) => sum + entry.value, 0);
  return {
    hours,
    headcount: crew.size,
    labor,
    mileage,
    days,
    perDiem,
    expenses,
    delay,
    total: cents(labor + mileage + perDiem + expenses),
  };
}
