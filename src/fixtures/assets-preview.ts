import type { Asset, AssetDetailData } from "@/features/assets/assets.types";

// Snapshot total from the approved list screenshot; individual book values
// are not provided for the other nine assets.
export const assetsPreviewBookValue = 167050;

export const assetsPreview: readonly Asset[] = [
  {
    id: "AST-010",
    assetNumber: "AST-010",
    assetTag: "AST-010",
    name: "Thermal Imaging Camera FLIR E8",
    description: "Thermal Imaging Camera FLIR E8 — company owned.",
    category: "equipment",
    subcategory: "Diagnostic",
    status: "available",
    manufacturer: "FLIR",
    model: "E8",
    year: 2022,
    serialNumber: "SN-70000",
    vin: "19LTA2022N1234567",
    currentLocation: "Shop Stock",
    purchaseDate: "2025-11-10",
    purchaseCost: 4200,
    currentValue: 3200,
  },
  {
    id: "AST-011",
    assetNumber: "AST-011",
    name: "Hydraulic Pipe Threader",
    category: "tool",
    status: "available",
    manufacturer: "Ridgid",
    model: "300 Compact",
    currentLocation: "Truck 7 Stock",
    purchaseCost: 7300,
  },
  {
    id: "AST-012",
    assetNumber: "AST-012",
    name: "Scissor Lift 19ft",
    category: "equipment",
    status: "available",
    manufacturer: "JLG",
    model: "1930ES",
    currentLocation: "Main Warehouse",
    purchaseCost: 10400,
  },
  {
    id: "AST-013",
    assetNumber: "AST-013",
    name: "Portable Generator 12kW",
    category: "equipment",
    status: "maintenance",
    manufacturer: "Generac",
    model: "RD01224",
    currentLocation: "Shop Stock",
    purchaseCost: 13500,
  },
  {
    id: "AST-003",
    assetNumber: "AST-003",
    name: "Milwaukee M18 Drill Kit",
    category: "tool",
    status: "available",
    manufacturer: "Milwaukee",
    model: "2804-22",
    currentLocation: "Shop",
    purchaseCost: 299,
  },
  {
    id: "AST-001",
    assetNumber: "AST-001",
    name: "Ford F-250 Super Duty",
    category: "vehicle",
    status: "assigned",
    manufacturer: "Ford",
    model: "F-250",
    assignedMemberName: "Mike Reynolds",
    currentLocation: "Truck 7",
    purchaseCost: 58000,
  },
  {
    id: "AST-004",
    assetNumber: "AST-004",
    name: "Fluke 87V Digital Multimeter",
    category: "test_equipment",
    status: "available",
    manufacturer: "Fluke",
    model: "87V",
    currentLocation: "Shop",
    purchaseCost: 449,
  },
  {
    id: "AST-006",
    assetNumber: "AST-006",
    name: "Greenlee Cable Puller",
    category: "tool",
    status: "maintenance",
    manufacturer: "Greenlee",
    model: "7600",
    currentLocation: "Shop",
    purchaseCost: 3200,
  },
  {
    id: "AST-005",
    assetNumber: "AST-005",
    name: "Kubota SVL95 Tracked Loader",
    category: "heavy_equipment",
    status: "in_use",
    manufacturer: "Kubota",
    model: "SVL95-2s",
    assignedWorkOrderNumber: "WO-2024-0156",
    currentLocation: "Job Site - 123 Main St",
    purchaseCost: 78500,
  },
  {
    id: "AST-002",
    assetNumber: "AST-002",
    name: "Enclosed Trailer 20ft",
    category: "trailer",
    status: "available",
    manufacturer: "Load Trail",
    model: "LT20",
    currentLocation: "Main Yard",
    purchaseCost: 12000,
  },
];

export function getAssetPreviewDetail(id: string): AssetDetailData | undefined {
  const asset = assetsPreview.find((candidate) => candidate.id === id);
  if (!asset) return undefined;
  // Only the reference asset's empty history is established by the screenshots.
  return asset.id === "AST-010"
    ? {
      asset,
      assignments: [],
      maintenanceSchedules: [],
      maintenanceRecords: [],
      calibrationRecords: [],
    }
    : { asset };
}
