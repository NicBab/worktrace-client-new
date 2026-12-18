import type { WorkOrder } from "@/features/work-orders/work-orders.types";

export type DashboardMetricKey =
  | "activeToday"
  | "inField"
  | "completedWeek"
  | "openConflicts"
  | "dlrsToday"
  | "jsasToday"
  | "timesheetsToday"
  | "expensesToday";

export type DashboardWorkOrder = Pick<
  WorkOrder,
  | "id"
  | "workOrderNumber"
  | "title"
  | "customerName"
  | "scheduledStartAt"
  | "priority"
  | "status"
  | "assignedCrewName"
>;

export interface DashboardApproval {
  id: string;
  title: string;
  workOrderNumber: string;
  updatedAt: string;
  kind: "review" | "signature";
}

export interface DashboardConflict {
  id: string;
  message: string;
  workOrderNumber: string;
  conflictType: string;
  severity: "warning" | "error";
}

export interface DashboardActivityItem {
  id: string;
  workOrderNumber: string;
  title: string;
  status: WorkOrder["status"];
  updatedAt: string;
}

export interface DashboardFieldMember {
  id: string;
  name: string;
  workOrderNumber: string;
  status: string;
}

// A missing value means the business source is unavailable, not a zero result.
export interface OfficeDashboardData {
  metrics?: Partial<Record<DashboardMetricKey, number>>;
  todayWorkOrders?: readonly DashboardWorkOrder[];
  pendingApprovals?: readonly DashboardApproval[];
  pendingApprovalCount?: number;
  conflictAlerts?: readonly DashboardConflict[];
  recentActivity?: readonly DashboardActivityItem[];
  fieldStatus?: readonly DashboardFieldMember[];
}
