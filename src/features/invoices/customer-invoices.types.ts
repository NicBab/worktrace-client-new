export interface CustomerInvoice {
  id: string;
  number: string;
  status: string;
  issueDate?: string;
  dueDate?: string;
  balanceDue: string;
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
