export type ReportKind = "dlr" | "safety" | "timesheets";
export type JobSource = {
  id: string;
  kind: "workOrder" | "project";
  number: string;
  name: string;
  customer: string;
  projectNumber?: string;
  site?: string;
};
export type EmployeeReport = {
  id: string;
  kind: ReportKind;
  number: string;
  job?: string;
  jobName?: string;
  site?: string;
  customer?: string;
  workDate: string;
  weekLabel?: string;
  hours?: number;
  risk?: string;
  status: string;
  correctionReason?: string;
};
export type ReportGateway = {
  records: readonly EmployeeReport[];
  jobs: readonly JobSource[];
  connected: boolean;
  createDraft?: (
    kind: "dlr" | "safety",
    job: JobSource,
  ) => Promise<EmployeeReport>;
  deleteDraft?: (id: string) => Promise<void>;
};
