import { Clock, TrendingUp, Wallet, type LucideIcon } from "lucide-react";

const metrics: readonly {
  label: string;
  value: string;
  icon: LucideIcon;
  hint?: string;
}[] = [
  { label: "Total hours", value: "0.0", icon: Clock },
  { label: "Approved timesheet hrs", value: "0.0", icon: Clock },
  { label: "Overtime", value: "0.0", icon: Clock },
  { label: "Reimbursements", value: "$0", icon: Wallet },
  {
    label: "Est. earnings",
    value: "—",
    icon: TrendingUp,
    hint: "No labor rate on file",
  },
];

export function PaySummaryCards() {
  return (
    <div
      className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5"
      aria-label="Time and pay summary"
    >
      {metrics.map(({ label, value, icon: Icon, hint }) => (
        <div key={label} className="wt-surface min-w-0 p-3">
          <div className="flex min-w-0 items-center gap-1.5 text-muted-foreground">
            <Icon className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="min-w-0 break-words text-[11px] tracking-wide uppercase">
              {label}
            </span>
          </div>
          <p className="mt-1 text-xl font-semibold tabular-nums">{value}</p>
          {hint && (
            <p className="mt-0.5 text-[11px] text-muted-foreground">{hint}</p>
          )}
        </div>
      ))}
    </div>
  );
}
