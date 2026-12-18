export type AbcClassification = "A" | "B" | "C";

export type InventoryItem = {
  id: string;
  itemNumber: string;
  name: string;
  description?: string;
  categoryName?: string;
  subcategory?: string;
  brand?: string;
  model?: string;
  manufacturer?: string;
  manufacturerPartNumber?: string;
  vendorPartNumber?: string;
  upc?: string;
  barcode?: string;
  unitOfMeasure: string;
  standardCost: number;
  preferredVendorName?: string;
  leadTimeDays: number;
  reorderPoint: number;
  minimumStock: number;
  maximumStock: number;
  abcClassification: AbcClassification;
  trackQuantity: boolean;
  trackSerial: boolean;
  trackLot: boolean;
  hasExpiration: boolean;
  hazmat: boolean;
  onHand: number;
  allocated: number;
  reserved: number;
  available: number;
};

export type InventoryStockStatus =
  | "In Stock"
  | "Low Stock"
  | "Below Min"
  | "Out of Stock"
  | "Non-stock";

export type InventoryTransaction = {
  id: string;
  transactionNumber: string;
  transactionType: string;
  quantity: number;
  warehouseName?: string;
  fromWarehouseName?: string;
  toWarehouseName?: string;
  memberName?: string;
  reference?: string;
  transactionDate: string;
};

export type InventorySerial = {
  id: string;
  serialNumber: string;
  status: string;
  warehouseName?: string;
  binCode?: string;
  receivedDate?: string;
};

export type InventoryLot = {
  id: string;
  lotNumber: string;
  quantityOnHand: number;
  warehouseName?: string;
  binCode?: string;
  receivedDate?: string;
  expirationDate?: string;
};

export type InventoryItemDetail = {
  item: InventoryItem;
  transactions: readonly InventoryTransaction[];
  serials: readonly InventorySerial[];
  lots: readonly InventoryLot[];
};

export type InventoryTransactionMode =
  | "receive"
  | "issue"
  | "transfer"
  | "adjustment";

export type InventoryWarehouseOption = {
  id: string;
  name: string;
};

export type InventoryFormOptions = {
  categories: readonly string[];
  vendors: readonly string[];
  warehouses: readonly InventoryWarehouseOption[];
};
