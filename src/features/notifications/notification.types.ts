export type EmployeeRevision = {
  id: string;
  number: string;
  type: "Daily Labor Report" | "Safety Report" | "Timesheet";
  reason: string;
  updatedAt: string;
  href: string;
};
