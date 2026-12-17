export const statuses = {
  draft: "Draft",
  unscheduled: "Unscheduled",
  scheduled: "Scheduled",
  dispatched: "Dispatched",
  en_route: "En Route",
  on_site: "On Site",
  safety_hold: "Safety Hold",
  in_progress: "In Progress",
  paused: "Paused",
  waiting_customer: "Waiting on Customer",
  waiting_parts: "Waiting on Parts",
  work_complete: "Work Complete",
  pending_review: "Pending Supervisor Review",
  pending_signature: "Pending Customer Signature",
  completed: "Completed",
  cancelled: "Cancelled",
} as const;
export const priorities = {
  low: "Low",
  normal: "Normal",
  high: "High",
  urgent: "Urgent",
  emergency: "Emergency",
} as const;
export type WorkOrder = {
  id: string;
  workOrderNumber: string;
  title: string;
  customerName: string;
  siteName: string;
  scheduledStartAt: string;
  priority: keyof typeof priorities;
  status: keyof typeof statuses;
  assignedCrewName: string;
  updated_date: string;
  description: string;
  assignedMemberIds: string[];
};
export const views = [
  "All",
  "Today",
  "Unscheduled",
  "Emergency",
  "My Work Orders",
  "Waiting",
  "Pending Review",
] as const;
export type View = (typeof views)[number];
export function matchesView(w: WorkOrder, view: View, memberId?: string) {
  switch (view) {
    case "Today":
      return (
        !!w.scheduledStartAt &&
        new Date(w.scheduledStartAt).toDateString() ===
          new Date().toDateString()
      );
    case "Unscheduled":
      return ["draft", "unscheduled"].includes(w.status);
    case "Emergency":
      return w.priority === "emergency";
    case "My Work Orders":
      return !!memberId && w.assignedMemberIds.includes(memberId);
    case "Waiting":
      return ["waiting_customer", "waiting_parts", "paused"].includes(w.status);
    case "Pending Review":
      return w.status === "pending_review";
    default:
      return true;
  }
}
