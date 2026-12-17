export const hourFields = [
    ["regular", "Regular", "REG"],
    ["overtime", "Overtime", "OT"],
    ["doubleTime", "Double time", "DT"],
    ["travel", "Travel", "TRAVEL"],
    ["breaks", "Breaks", "BREAK"],
    ["pto", "PTO", "PTO"],
    ["commission", "Commission", "COMMISSION"],
] as const;
export type HourKey = (typeof hourFields)[number][0];
export type Hours = Record<HourKey, number>;
export interface Entry extends Hours {
    id: string;
    date: string;
    job: string;
    customer: string;
    project: string;
    notes: string;
}
export interface Timesheet {
    id: string;
    number: string;
    employee: string;
    role: string;
    start: string;
    end: string;
    period: string;
    status: "Draft" | "Submitted" | "Approved" | "Returned for Correction";
    submitted: string;
    approvedBy: string;
    approvedOn: string;
    entries: Entry[];
    history: {
        id: string;
        action: string;
        actor: string;
        date: string;
        notes: string;
    }[];
}
export const panel = "rounded-xl border border-border bg-card";
export const field = "h-9 w-full min-w-0 rounded-md border border-border bg-background px-3 text-sm outline-none focus:border-primary";
export const outline = "inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-md border border-border px-3 text-xs hover:bg-accent disabled:opacity-50";
export function totals(entries: Entry[]): Hours {
    const result: Hours = { regular: 0, overtime: 0, doubleTime: 0, travel: 0, breaks: 0, pto: 0, commission: 0 };
    for (const entry of entries)
        for (const [key] of hourFields)
            result[key] += entry[key];
    return result;
}
export function paid(hours: Hours) {
    return hours.regular + hours.overtime + hours.doubleTime + hours.travel + hours.pto;
}
export function amount(value: number) {
    return Number(value.toFixed(2)).toString();
}
