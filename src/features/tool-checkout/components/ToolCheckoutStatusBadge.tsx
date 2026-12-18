import type { ToolCheckoutStatus } from "../tool-checkout.types";
import { toolCheckoutStatusLabels } from "../tool-checkout.utils";

const tones: Record<ToolCheckoutStatus, string> = {
  checked_out: "border-primary/25 bg-primary/10 text-primary",
  returned:
    "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 [.theme-light_&]:text-emerald-700",
  lost: "border-rose-500/20 bg-rose-500/10 text-rose-400 [.theme-light_&]:text-rose-700",
  damaged:
    "border-amber-500/20 bg-amber-500/10 text-amber-400 [.theme-light_&]:text-amber-700",
};

export function ToolCheckoutStatusBadge({
  status,
}: {
  status: ToolCheckoutStatus;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium ${tones[status]}`}
    >
      <span className="size-1.5 rounded-full bg-current opacity-80" />
      {toolCheckoutStatusLabels[status]}
    </span>
  );
}
