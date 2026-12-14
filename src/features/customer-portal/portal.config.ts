import {
  Globe,
  ClipboardList,
  FolderKanban,
  FileText,
  Receipt,
  FolderOpen,
  CheckSquare,
  MessageSquare,
  User,
  ChartNoAxesCombined,
} from "lucide-react";
export const portalNavigation = [
  { label: "Dashboard", slug: "dashboard", icon: Globe },
  { label: "Work Orders", slug: "work-orders", icon: ClipboardList },
  { label: "Projects", slug: "projects", icon: FolderKanban },
  { label: "Estimates", slug: "estimates", icon: FileText },
  { label: "Invoices", slug: "invoices", icon: Receipt },
  { label: "Reporting", slug: "reporting", icon: ChartNoAxesCombined },
  { label: "Documents", slug: "documents", icon: FolderOpen },
  { label: "Approvals", slug: "approvals", icon: CheckSquare },
  { label: "Messages", slug: "messages", icon: MessageSquare },
  { label: "Profile", slug: "profile", icon: User },
] as const;
export type PortalSection = (typeof portalNavigation)[number]["slug"];
