export interface CustomerReport {
  id: string;
  number: string;
  kind: "labor" | "safety";
  title: string;
  workDate: string;
  workDateISO: string;
  jobNumber?: string;
  project?: string;
  employee?: string;
  customer?: string;
  site?: string;
  crew?: string;
  supervisor?: string;
  status: string;
  approval: string;
  highestRisk?: string;
  criticalHazard?: boolean;
  version?: string;
  description?: string;
  scopeOfWork?: string;
  siteConditions?: string;
  hours?: readonly {
    id: string;
    description: string;
    regular: string;
    overtime: string;
    doubleTime: string;
  }[];
  canSign?: boolean;
  audit?: readonly {
    id: string;
    name: string;
    decision: string;
    date: string;
  }[];
}
export interface CustomerSignature {
  method: "typed" | "drawn";
  name: string;
  signature: string;
}
