import type {
  PurchaseOrderDetailRecord,
  PurchaseOrderFormOptions,
  PurchaseOrderLineRecord,
  PurchaseOrderRecord,
  PurchaseOrderStatus,
} from "@/features/purchase-orders/purchase-orders.types";
import { inventoryPreviewItems } from "./inventory-preview";
import { previewJobs } from "./report-preview";
import { vendorPreviewRecords } from "./vendors-preview";
import { warehousePreviewRecords } from "./warehouses-preview";

// Screenshot snapshot only. Historical totals are read values, not recomputed
// from the subset of PO lines visible in the supplied references.
const rows = [
  ["PO-2026-0020", "Fastenal", "North Yard Container", "2026-12-19", 920, "ordered"],
  ["PO-2026-0021", "Ferguson HVAC Supply", "South Service Van Stock", "2026-12-24", 1613, "partially_received"],
  ["PO-2026-0022", "Wesco Distribution", "Shop Stock", "2026-12-29", 2306, "approved"],
  ["PO-2026-0023", "Sunbelt Rentals", "Truck 7 Stock", "2027-01-03", 2999, "draft"],
  ["PO-2026-0024", "Motion Industries", "Main Warehouse", "2027-01-08", 3691, "received"],
  ["PO-MS00WQ4F", "Grainger Industrial Supply", "Main Warehouse", "2026-07-31", 800, "approved"],
] as const;

export const purchaseOrderPreviewRecords: readonly PurchaseOrderRecord[] = rows.map(
  ([poNumber, vendorName, warehouseName, expectedDate, total, status]: typeof rows[number]): PurchaseOrderRecord => ({
    id: `preview-${poNumber.toLowerCase()}`,
    poNumber,
    vendorName,
    warehouseName,
    expectedDate,
    status: status satisfies PurchaseOrderStatus,
    jobType: poNumber === "PO-MS00WQ4F" ? undefined : "general",
    requesterName: poNumber === "PO-MS00WQ4F" ? undefined : "Lena Ortiz",
    buyerName: poNumber === "PO-2026-0020" ? "Ravi Desai" : undefined,
    approvalRequired: ["PO-2026-0020", "PO-MS00WQ4F"].includes(poNumber) ? false : undefined,
    submittedDate: ["PO-2026-0020", "PO-MS00WQ4F"].includes(poNumber) ? "2026-11-24" : undefined,
    approvedDate: ["PO-2026-0020", "PO-MS00WQ4F"].includes(poNumber) ? "2026-12-07" : undefined,
    orderedDate: poNumber === "PO-2026-0020" ? "2026-12-13" : undefined,
    shippingMethod: poNumber === "PO-MS00WQ4F" ? "Ground" : undefined,
    paymentTerms: poNumber === "PO-MS00WQ4F" ? "Net 30" : undefined,
    subtotal: poNumber === "PO-2026-0020" ? 850 : total,
    tax: poNumber === "PO-2026-0020" ? 70 : 0,
    discount: 0,
    total,
    notes: poNumber === "PO-MS00WQ4F" ? "Restock order for low/out of stock items." : poNumber === "PO-2026-0020" ? "Restock order for North Yard Container." : undefined,
  }),
);

function previewLine(order: PurchaseOrderRecord, lineNumber: number, itemNumber: string, quantity: number, unitCost: number, description?: string): PurchaseOrderLineRecord {
  const item = inventoryPreviewItems.find((record) => record.itemNumber === itemNumber);
  if (!item) throw new Error(`Missing preview item: ${itemNumber}`);
  return {
    id: `${order.id}-line-${lineNumber}`,
    poId: order.id,
    lineNumber,
    itemId: item.id,
    itemNumber,
    itemName: item.name,
    description: description ?? item.description,
    quantity,
    unitOfMeasure: item.unitOfMeasure,
    unitCost,
    lineTotal: quantity * unitCost,
    expectedDate: order.poNumber === "PO-2026-0020" ? "2026-12-20" : undefined,
    receivedQuantity: 0,
    remainingQuantity: quantity,
    status: "open",
    createdDate: order.poNumber === "PO-2026-0020" ? "2026-12-16T23:46:19" : undefined,
    isSample: true,
  };
}

export function getPurchaseOrderPreviewDetail(id: string): PurchaseOrderDetailRecord | undefined {
  const order = purchaseOrderPreviewRecords.find((record) => record.id === id);
  if (!order) return undefined;
  const lines = order.poNumber === "PO-MS00WQ4F" ? [
    previewLine(order, 1, "EL-002", 25, 12.52, "Standard 20 amp single pole circuit breaker"),
    previewLine(order, 2, "SF-001", 20, 18.75, "ANSI Class 2 high-visibility safety vest, large"),
    previewLine(order, 3, "ME-002", 10, 11.2, "Deep groove ball bearing, 25mm bore, double sealed"),
  ] : order.poNumber === "PO-2026-0020" ? [
    previewLine(order, 1, "ME-010", 5, 18.75),
    previewLine(order, 2, "HV-011", 12, 14.25),
  ] : [];
  return { order, lines };
}

// A separate inventory KPI snapshot from the PO screenshot, not a PO count.
export const purchaseOrderPreviewToReorderCount = 5;

export const purchaseOrderPreviewOptions: PurchaseOrderFormOptions = {
  jobs: previewJobs.map(({ id, kind, number, name, customer }) => ({ id, kind, number, name, customer })),
  vendors: vendorPreviewRecords.filter((vendor) => vendor.isActive).map(({ id, name }) => ({ id, label: name })),
  warehouses: warehousePreviewRecords.filter((warehouse) => warehouse.status === "active").map(({ id, name }) => ({ id, label: name })),
  items: inventoryPreviewItems.map(({ id, itemNumber, name, standardCost }) => ({ id, label: `${itemNumber} — ${name}`, standardCost })),
};
