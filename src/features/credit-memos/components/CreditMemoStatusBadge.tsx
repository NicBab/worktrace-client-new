import { DotBadge, type DotBadgeTone } from "@/components/ui/DotBadge";
import type { CreditMemoStatus } from "../credit-memos.types";
import { creditMemoStatusLabels } from "../credit-memos.utils";

const tones: Record<CreditMemoStatus, DotBadgeTone> = {
  draft: "neutral",
  internal_review: "amber",
  approved: "primary",
  issued: "blue",
  applied: "emerald",
  partially_applied: "orange",
  fully_applied: "emerald",
  voided: "neutral",
  exported: "emerald",
};

export function CreditMemoStatusBadge({
  status,
}: {
  status: CreditMemoStatus;
}) {
  return (
    <DotBadge tone={tones[status]}>{creditMemoStatusLabels[status]}</DotBadge>
  );
}
