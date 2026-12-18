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
