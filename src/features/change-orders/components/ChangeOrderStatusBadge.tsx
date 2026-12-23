import { DotBadge, type DotBadgeTone } from "@/components/ui/DotBadge";
import type { ChangeOrderStatus } from "../change-orders.types";
import { changeOrderStatusLabels } from "../change-orders.utils";

const tones: Partial<Record<ChangeOrderStatus, DotBadgeTone>> = {
  sent: "blue",
  accepted: "emerald",
  applied: "emerald",
  rejected: "destructive",
};
export function ChangeOrderStatusBadge({
  status,
}: {
  status: ChangeOrderStatus;
}) {
  return (
    <DotBadge tone={tones[status]}>{changeOrderStatusLabels[status]}</DotBadge>
  );
}
