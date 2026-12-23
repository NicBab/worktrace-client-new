import type { ReactNode } from "react";

export type DotBadgeTone =
  | "neutral"
  | "blue"
  | "cyan"
  | "primary"
  | "amber"
  | "orange"
  | "emerald"
  | "destructive";

const tones: Record<DotBadgeTone, string> = {
  neutral: "border-border bg-muted/40 text-muted-foreground",
  blue: "border-blue-500/20 bg-blue-500/10 text-blue-400 [.theme-light_&]:text-blue-700",
  cyan: "border-cyan-500/20 bg-cyan-500/10 text-cyan-400 [.theme-light_&]:text-cyan-700",
  primary: "border-primary/20 bg-primary/10 text-primary",
  amber:
    "border-amber-500/20 bg-amber-500/10 text-amber-400 [.theme-light_&]:text-amber-700",
  orange:
    "border-orange-500/20 bg-orange-500/10 text-orange-400 [.theme-light_&]:text-orange-700",
  emerald:
    "border-emerald-500/20 bg-emerald-500/10 text-emerald-400 [.theme-light_&]:text-emerald-700",
  destructive: "border-destructive/20 bg-destructive/10 text-destructive",
};

export function DotBadge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: DotBadgeTone;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs font-medium ${tones[tone]}`}
    >
      <span
        aria-hidden="true"
        className="size-1.5 shrink-0 rounded-full bg-current opacity-80"
      />
      {children}
    </span>
  );
}
