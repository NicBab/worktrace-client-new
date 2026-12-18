export interface CustomerApproval {
  id: string;
  kind: "estimate" | "change-order" | "invoice";
  title: string;
  number: string;
  total: string;
  canReview?: boolean;
}
