import type { Timesheet } from "../timesheet.types";
export function TimesheetBadge({ status }: { status: Timesheet["status"] }) {
  const tone = {
    Draft: "border-border bg-muted text-muted-foreground",
    Submitted: "border-blue-500/20 bg-blue-500/10 text-blue-400",
    Approved: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
    "Returned for Correction":
      "border-orange-500/20 bg-orange-500/10 text-orange-400",
  }[status];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-xs ${tone}`}
    >
      <span className="size-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
