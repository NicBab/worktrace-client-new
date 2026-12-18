import type { PurchaseOrderLineDraft, PurchaseOrderStatus } from "./purchase-orders.types";

const currency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

export function formatPurchaseOrderMoney(value: number) {
  return currency.format(value);
}

export function draftLineTotal(line: PurchaseOrderLineDraft) {
  return Math.max(0, Number(line.quantity) || 0) * Math.max(0, Number(line.unitCost) || 0);
}

export function isValidDraftLine(line: PurchaseOrderLineDraft) {
  return !!line.itemId && !!line.quantity.trim() && !!line.unitCost.trim() &&
    Number.isFinite(Number(line.quantity)) && Number(line.quantity) > 0 &&
    Number.isFinite(Number(line.unitCost)) && Number(line.unitCost) >= 0;
}

export const purchaseOrderTransitions: Record<PurchaseOrderStatus, readonly PurchaseOrderStatus[]> = {
  draft: ["pending_approval", "approved", "ordered", "cancelled"],
  pending_approval: ["approved", "draft", "cancelled"],
  approved: ["ordered", "cancelled"],
  ordered: ["partially_received", "received", "cancelled"],
  partially_received: ["received", "cancelled"],
  received: ["closed"],
  closed: [],
  cancelled: [],
};
