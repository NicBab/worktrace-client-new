export interface AvailableTool {
  id: string;
  assetNumber: string;
  name: string;
  category: string;
  manufacturer?: string;
}

export interface OpenToolCheckout {
  id: string;
  assetNumber: string;
  assetName: string;
  checkedOutAt: string;
  expectedReturnAt?: string;
}

export interface ToolReturnRecord {
  id: string;
  assetNumber: string;
  assetName: string;
  status: string;
  returnCondition: string;
  actualReturnAt: string;
}

export type ToolCheckoutStatus = "checked_out" | "returned" | "lost" | "damaged";

export type ToolReturnCondition = "good" | "fair" | "damaged" | "lost";

export interface ToolCheckoutRecord extends OpenToolCheckout {
  assetId?: string;
  checkedOutByMembershipId?: string;
  checkedOutByName?: string;
  actualReturnAt?: string;
  returnCondition?: ToolReturnCondition;
  returnedToMembershipId?: string;
  returnedToName?: string;
  status: ToolCheckoutStatus;
  notes?: string;
  createdDate?: string;
  isSample?: boolean;
}
