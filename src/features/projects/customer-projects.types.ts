export interface CustomerProject {
  id: string;
  number: string;
  title: string;
  status: string;
  startDate?: string;
  endDate?: string;
  customer?: string;
  description?: string;
  workOrders?: readonly {
    id: string;
    title: string;
    number: string;
    status: string;
  }[];
}
