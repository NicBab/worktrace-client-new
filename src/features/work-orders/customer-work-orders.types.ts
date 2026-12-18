export interface CustomerWorkOrder {
  id: string;
  number: string;
  title: string;
  status: string;
  priority: string;
  scheduled?: string;
  project?: string;
  description?: string;
  crew?: readonly { id: string; name: string; role?: string }[];
  documents?: readonly { id: string; title: string; number?: string }[];
}
