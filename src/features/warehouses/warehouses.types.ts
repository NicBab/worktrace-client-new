export type Warehouse = {
  id: string;
  code: string;
  name: string;
  warehouseType: string;
  managerName?: string;
  address?: string;
  city?: string;
  state?: string;
  zip?: string;
  phone?: string;
  hours?: string;
  status: "active" | "inactive";
  isDefault: boolean;
  notes?: string;
};

export type WarehouseBin = {
  id: string;
  fullBinCode: string;
  aisle?: string;
  rack?: string;
  shelf?: string;
  bin?: string;
  capacity?: number;
};

export type WarehouseBinFields = {
  aisle: string;
  rack: string;
  shelf: string;
  bin: string;
  capacity: string;
};

// Read model for the warehouse detail response, not inventory mutation data.
export type WarehouseStockedItem = {
  id: string;
  itemNumber: string;
  name: string;
  onHand: number;
  unitOfMeasure: string;
  status: string;
};

export type WarehouseDetailRecord = {
  warehouse: Warehouse;
  bins: readonly WarehouseBin[];
  stockedItems: readonly WarehouseStockedItem[];
};
