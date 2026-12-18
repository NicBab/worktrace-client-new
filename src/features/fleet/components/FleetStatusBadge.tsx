import type { FleetRecordStatus } from "../fleet.types";
import { fleetStatusLabels } from "../fleet.utils";

const tones = {
  neutral: "border-border bg-muted/40 text-muted-foreground",
  primary: "border-primary/25 bg-primary/10 text-primary",
  green:
    "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 [.theme-light_&]:text-emerald-700",
  amber:
    "border-amber-500/20 bg-amber-500/10 text-amber-400 [.theme-light_&]:text-amber-700",
  rose: "border-rose-500/20 bg-rose-500/10 text-rose-400 [.theme-light_&]:text-rose-700",
} as const;

const statusTones: Record<FleetRecordStatus, keyof typeof tones> = {
  available: "green",
  assigned: "primary",
  in_use: "primary",
  maintenance: "amber",
  out_of_service: "rose",
  retired: "neutral",
  active: "neutral",
  in_shop: "neutral",
};

export function FleetStatusBadge({ status }: { status: FleetRecordStatus }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium ${tones[statusTones[status] ?? "neutral"]}`}
    >
      <span className="size-1.5 rounded-full bg-current opacity-80" />
      {fleetStatusLabels[status] ?? status}
    </span>
  );
}
