import type {
  ChangeOrderRecord,
  ChangeOrderStatus,
} from "./change-orders.types";

export const changeOrderStatusLabels: Record<ChangeOrderStatus, string> = {
  approved: "approved",
  pending: "pending",
  sent: "Sent",
  draft: "Draft",
  accepted: "Accepted",
  rejected: "Rejected",
  applied: "Applied",
  superseded: "Superseded",
};

export function filterChangeOrders(
  records: readonly ChangeOrderRecord[],
  search: string,
) {
  const query = search.trim().toLowerCase();
  return records.filter((record) =>
    [
      record.number,
      record.customer,
      record.project,
      record.title,
      changeOrderStatusLabels[record.status],
      record.reason,
    ].some((value) => value?.toLowerCase().includes(query)),
  );
}

export function formatScheduleImpact(days?: number) {
  return days === undefined ? "—" : `${days > 0 ? "+" : ""}${days}d`;
}
