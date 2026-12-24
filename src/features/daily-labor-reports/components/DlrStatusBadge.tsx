const statusTones: Record<string, string> = {
  Draft: "border-border bg-muted text-muted-foreground",
  "Crew Complete": "border-cyan-500/20 bg-cyan-500/10 text-cyan-400",
  Submitted: "border-blue-500/20 bg-blue-500/10 text-blue-400",
  "Awaiting Supervisor Review":
    "border-amber-500/20 bg-amber-500/10 text-amber-400",
  Approved: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  "Awaiting Customer Signature":
    "border-amber-500/20 bg-amber-500/10 text-amber-400",
  "Customer Signed": "border-emerald-500/20 bg-emerald-500/10 text-emerald-400",
  "Returned for Correction":
    "border-orange-500/20 bg-orange-500/10 text-orange-400",
  "Revision Requested": "border-orange-500/20 bg-orange-500/10 text-orange-400",
  Rejected: "border-red-500/20 bg-red-500/10 text-red-400",
};

export function DlrStatusBadge({ status }: { status: string }) {
  const tone = statusTones[status] ?? statusTones.Draft;
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-md border px-2 py-0.5 font-sans text-xs ${tone}`}
    >
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-current"
      />
      {status}
    </span>
  );
}
