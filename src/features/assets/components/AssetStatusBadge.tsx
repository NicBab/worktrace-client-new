import type { AssetCategory, AssetStatus } from "../assets.types";
import { assetLabel } from "../assets.utils";

const tones = {
  neutral: "border-border bg-muted/40 text-muted-foreground",
  primary: "border-primary/25 bg-primary/10 text-primary",
  green: "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 [.theme-light_&]:text-emerald-700",
  amber: "border-amber-500/20 bg-amber-500/10 text-amber-400 [.theme-light_&]:text-amber-700",
  rose: "border-rose-500/20 bg-rose-500/10 text-rose-400 [.theme-light_&]:text-rose-700",
  cyan: "border-cyan-500/20 bg-cyan-500/10 text-cyan-400 [.theme-light_&]:text-cyan-700",
} as const;

type Tone = keyof typeof tones;

const statusTones: Record<AssetStatus, Tone> = {
  available: "green",
  assigned: "primary",
  in_use: "primary",
  maintenance: "amber",
  calibration: "amber",
  out_of_service: "rose",
  lost: "rose",
  retired: "neutral",
  disposed: "neutral",
  rental: "cyan",
};

const categoryTones: Partial<Record<AssetCategory, Tone>> = {
  vehicle: "primary",
  heavy_equipment: "amber",
  test_equipment: "cyan",
};

function AssetBadge({ label, tone }: { label: string; tone: Tone; }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-md border px-2 py-0.5 text-xs font-medium ${tones[tone]}`}
    >
      <span className="size-1.5 rounded-full bg-current opacity-80" />
      {label}
    </span>
  );
}

export function AssetStatusBadge({ status }: { status: AssetStatus; }) {
  return <AssetBadge label={assetLabel(status)} tone={statusTones[status] ?? "neutral"} />;
}

export function AssetCategoryBadge({ category }: { category: AssetCategory; }) {
  return <AssetBadge label={assetLabel(category)} tone={categoryTones[category] ?? "neutral"} />;
}
