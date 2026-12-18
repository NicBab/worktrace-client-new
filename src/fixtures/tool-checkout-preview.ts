import type {
  AvailableTool,
  ToolCheckoutRecord,
} from "@/features/tool-checkout/tool-checkout.types";
import { assetsPreview } from "./assets-preview";

// Captured reference snapshot; keeps date-only due records stable across reviews.
export const toolCheckoutPreviewAsOf = "2026-12-18T12:00:00-06:00";

export const toolCheckoutPreview: readonly ToolCheckoutRecord[] = [
  {
    id: "checkout-preview-01",
    assetId: "6a64fe3583b1fef15c7b36e8",
    assetNumber: "AST-003",
    assetName: "Milwaukee M18 Drill Kit",
    checkedOutByMembershipId: "u-5",
    checkedOutByName: "Tomás García",
    checkedOutAt: "2026-12-16T04:29:44-06:00",
    actualReturnAt: "2026-12-16T04:59:37-06:00",
    returnCondition: "good",
    returnedToMembershipId: "u-5",
    returnedToName: "Tomás García",
    status: "returned",
    createdDate: "2026-12-16T10:29:45-06:00",
    isSample: false,
  },
  {
    id: "checkout-preview-02",
    assetNumber: "AST-002",
    assetName: "Enclosed Trailer 20ft",
    checkedOutByName: "Jake Sullivan",
    checkedOutAt: "2026-12-15",
    expectedReturnAt: "2026-12-18",
    actualReturnAt: "2026-12-16",
    status: "returned",
  },
  {
    id: "checkout-preview-03",
    assetNumber: "AST-006",
    assetName: "Greenlee Cable Puller",
    checkedOutByName: "Amara Okafor",
    checkedOutAt: "2026-12-14",
    expectedReturnAt: "2026-12-18",
    status: "checked_out",
  },
  {
    id: "checkout-preview-04",
    assetNumber: "AST-004",
    assetName: "Fluke 87V Digital Multimeter",
    checkedOutByName: "Lena Ortiz",
    checkedOutAt: "2026-12-13",
    expectedReturnAt: "2026-12-18",
    actualReturnAt: "2026-12-14",
    status: "returned",
  },
  {
    id: "checkout-preview-05",
    assetNumber: "AST-001",
    assetName: "Ford F-250 Super Duty",
    checkedOutByName: "Tomás García",
    checkedOutAt: "2026-12-12",
    expectedReturnAt: "2026-12-18",
    status: "checked_out",
  },
  {
    id: "checkout-preview-06",
    assetNumber: "AST-005",
    assetName: "Kubota SVL95 Tracked Loader",
    checkedOutByName: "Eli Carter",
    checkedOutAt: "2026-12-11",
    expectedReturnAt: "2026-12-18",
    actualReturnAt: "2026-12-12",
    status: "returned",
  },
  {
    id: "checkout-preview-07",
    assetNumber: "AST-003",
    assetName: "Milwaukee M18 Drill Kit",
    checkedOutByName: "Ravi Desai",
    checkedOutAt: "2026-12-10",
    expectedReturnAt: "2026-12-18",
    status: "checked_out",
  },
  {
    id: "checkout-preview-08",
    assetNumber: "AST-003",
    assetName: "Milwaukee M18 Drill Kit",
    checkedOutByName: "Lisa Park",
    checkedOutAt: "2026-07-25",
    expectedReturnAt: "2026-07-28",
    actualReturnAt: "2026-07-29",
    status: "returned",
  },
];

// Use the existing Assets preview rather than maintaining a second asset master.
export const toolCheckoutPreviewTools: readonly AvailableTool[] = assetsPreview
  .filter((asset) => asset.category === "tool" && asset.status === "available")
  .map(({ id, assetNumber, name, category, manufacturer }) => ({
    id,
    assetNumber,
    name,
    category,
    manufacturer,
  }));
