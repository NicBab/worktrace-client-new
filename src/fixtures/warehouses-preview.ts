import type {
  Warehouse,
  WarehouseDetailRecord,
} from "@/features/warehouses/warehouses.types";

export const warehousePreviewRecords: readonly Warehouse[] = [
  {
    id: "preview-wh-02",
    code: "WH-02",
    name: "North Yard Container",
    warehouseType: "yard",
    managerName: "Ravi Desai",
    address: "1500 Industrial Blvd",
    city: "Plano",
    state: "TX",
    zip: "75207",
    phone: "(214) 555-0310",
    hours: "M-F 6am-6pm, Sat 7am-noon",
    status: "active",
    isDefault: false,
  },
  {
    id: "preview-van-04",
    code: "VAN-04",
    name: "South Service Van Stock",
    warehouseType: "vehicle",
    managerName: "Marcus Bennett",
    city: "Dallas",
    state: "TX",
    status: "active",
    isDefault: false,
  },
  {
    id: "preview-truck-7",
    code: "TRUCK-7",
    name: "Truck 7 Stock",
    warehouseType: "truck_stock",
    status: "active",
    isDefault: false,
  },
  {
    id: "preview-shop",
    code: "SHOP",
    name: "Shop Stock",
    warehouseType: "shop",
    managerName: "Dave Chen",
    city: "Dallas",
    state: "TX",
    status: "active",
    isDefault: false,
  },
  {
    id: "preview-wh-01",
    code: "WH-01",
    name: "Main Warehouse",
    warehouseType: "main",
    managerName: "Mike Reynolds",
    city: "Dallas",
    state: "TX",
    status: "active",
    isDefault: true,
  },
];

export function getWarehousePreviewDetail(
  id: string,
): WarehouseDetailRecord | undefined {
  const warehouse = warehousePreviewRecords.find((record) => record.id === id);
  return warehouse ? { warehouse, bins: [], stockedItems: [] } : undefined;
}
