export interface CustomerEstimate {
  id: string;
  number: string;
  title: string;
  status: string;
  issueDate?: string;
  validUntil?: string;
  total: string;
  items?: readonly {
    id: string;
    description: string;
    quantity: string;
    unitPrice: string;
    amount: string;
  }[];
  canReview?: boolean;
}
