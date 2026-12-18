export interface PurchaseOrderOption {
  id: string;
  label: string;
}

export interface PurchaseOrderLineDraft {
  id: number;
  itemId: string;
  quantity: string;
  unitCost: string;
}

export type PurchaseOrderStatus =
  | "draft"
  | "pending_approval"
  | "approved"
  | "ordered"
  | "partially_received"
  | "received"
  | "closed"
  | "cancelled";

export type PurchaseOrderLineStatus = "open" | "partially_received" | "received" | "cancelled";

export interface PurchaseOrderRecord {
  id: string;
  poNumber: string;
  vendorName: string;
  jobNumber?: string;
  jobType?: "workOrder" | "project" | "general";
  customerName?: string;
  requesterName?: string;
  buyerName?: string;
  warehouseName?: string;
  expectedDate?: string;
  shippingMethod?: string;
  paymentTerms?: string;
  approvalRequired?: boolean;
  submittedDate?: string;
  approvedBy?: string;
  approvedDate?: string;
  orderedDate?: string;
  subtotal: number;
  tax: number;
  discount: number;
  total: number;
  status: PurchaseOrderStatus;
  notes?: string;
}

export interface PurchaseOrderLineRecord {
  id: string;
  poId: string;
  lineNumber: number;
  itemId: string;
  itemNumber: string;
  itemName: string;
  description?: string;
  quantity: number;
  unitOfMeasure: string;
  unitCost: number;
  lineTotal: number;
  expectedDate?: string;
  receivedQuantity: number;
  remainingQuantity: number;
  status: PurchaseOrderLineStatus;
  createdDate?: string;
  isSample: boolean;
}

export interface PurchaseOrderDetailRecord {
  order: PurchaseOrderRecord;
  lines: readonly PurchaseOrderLineRecord[];
}

export interface PurchaseOrderJobOption {
  id: string;
  kind: "workOrder" | "project";
  number: string;
  name: string;
  customer?: string;
}

export type PurchaseOrderAssignment = "workOrder" | "project" | "general";

export interface PurchaseOrderItemOption extends PurchaseOrderOption {
  standardCost: number;
}

export interface PurchaseOrderFormOptions {
  jobs: readonly PurchaseOrderJobOption[];
  vendors: readonly PurchaseOrderOption[];
  warehouses: readonly PurchaseOrderOption[];
  items: readonly PurchaseOrderItemOption[];
}
