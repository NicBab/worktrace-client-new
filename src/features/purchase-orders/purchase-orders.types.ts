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
