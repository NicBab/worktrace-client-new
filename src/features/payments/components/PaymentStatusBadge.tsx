import { DotBadge, type DotBadgeTone } from "@/components/ui/DotBadge";
import type { PaymentStatus } from "../payments.types";
import { paymentStatusLabels } from "../payments.utils";
const tones: Record<PaymentStatus, DotBadgeTone> = {
  pending: "amber",
  confirmed: "cyan",
  partially_allocated: "primary",
  fully_allocated: "emerald",
  reversed: "neutral",
  failed: "destructive",
  voided: "neutral",
};
export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  return (
    <DotBadge tone={tones[status]}>{paymentStatusLabels[status]}</DotBadge>
  );
}
