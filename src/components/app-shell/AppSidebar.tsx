import {
  Radio,
  Users,
  FolderKanban,
  Package,
  Warehouse,
  Truck,
  Car,
  DollarSign,
  FilePlus,
  ClipboardCheck,
  Receipt,
  RotateCcw,
  Wallet,
  TrendingUp,
  BookOpen,
  FolderOpen,
  Tags,
  ScrollText,
  Sparkles,
  LayoutDashboard,
  ClipboardList,
  UsersRound,
  Wrench,
  Hammer,
  FileText,
  CreditCard,
  ChartNoAxesColumn,
  Globe,
  HardHat,
  Settings,
  ShieldCheck,
  Palette,
  Plug,
  Building2,
  Star,
  Pin,
  Clock,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/ui/Logo";
import { navigation } from "@/config/navigation";
const icons: Record<string, typeof LayoutDashboard> = {
  Dashboard: LayoutDashboard,
  "Work Orders": ClipboardList,
  Dispatch: Radio,
  "My Work": HardHat,
  Customers: Users,
  Projects: FolderKanban,
  "Daily Labor Reports": FileText,
  Safety: ShieldCheck,
  Timesheets: Clock,
  Inventory: Package,
  Warehouses: Warehouse,
  Vendors: Building2,
  "Purchase Orders": ClipboardList,
  Assets: Truck,
  Fleet: Car,
  Maintenance: Wrench,
  "Tool Checkout": Hammer,
  Overview: DollarSign,
  Estimates: FileText,
  "Change Orders": FilePlus,
  "Billing Review": ClipboardCheck,
  Invoices: Receipt,
  Payments: CreditCard,
  "Credit Memos": RotateCcw,
  Expenses: Wallet,
  "Job Costing": TrendingUp,
  "Rate Books": BookOpen,
  Documents: FolderOpen,
  Analytics: ChartNoAxesColumn,
  "Document Analytics": ChartNoAxesColumn,
  "Customer Portal": Globe,
  "Employee Portal": HardHat,
  Team: UsersRound,
  Crews: Users,
  "Roles & Permissions": ShieldCheck,
  "Financial Settings": Settings,
  "Company Settings": Settings,
  "Document Categories": Tags,
  Appearance: Palette,
  Subscription: CreditCard,
  Integrations: Plug,
  "Audit Log": ScrollText,
  "Enterprise Platform": Building2,
  "AI Platform": Sparkles,
};
export function AppSidebar({ onNavigate }: { onNavigate: () => void }) {
  const pathname = usePathname();
  return (
    <aside className="flex h-full w-60 flex-col border-r border-sidebar-border bg-sidebar">
      <div className="flex h-14 shrink-0 items-center border-b border-sidebar-border px-3">
        <Logo />
      </div>
      <nav
        aria-label="Primary"
        className="flex-1 space-y-5 overflow-y-auto px-2 py-3"
      >
        {navigation.map((section) => (
          <div key={section.label} className="space-y-0.5">
            <p className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
              {section.label}
            </p>
            {section.items.map((item) => {
              const Icon = icons[item.label] ?? FileText;
              return item.path === "/dashboard" ||
                item.path === "/admin/team" ||
                item.path === "/customers" ||
                item.path === "/timesheets" ||
                item.path === "/portal" ||
                item.path === "/employee" ? (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={onNavigate}
                  className={`flex h-9 items-center rounded-lg gap-2.5 px-2.5 text-sm font-medium ${pathname === item.path ? "bg-primary/10 text-primary" : "text-sidebar-foreground"}`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </Link>
              ) : (
                <span
                  key={item.path}
                  aria-disabled="true"
                  title="Not implemented in foundation"
                  className="flex h-9 items-center rounded-lg gap-2.5 px-2.5 text-sm text-sidebar-foreground "
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </span>
              );
            })}
          </div>
        ))}
      </nav>
      <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap border-t border-sidebar-border px-2 py-2 text-xs text-muted-foreground">
        <span className="flex items-center gap-1 rounded bg-muted px-2 py-1 text-foreground">
          <Star className="size-3" />
          Favorites
        </span>
        <span className="flex items-center gap-1">
          <Pin className="size-3" />
          Pinned
        </span>
        <span className="flex items-center gap-1">
          <Clock className="size-3" />
          Recent
        </span>
      </div>
    </aside>
  );
}
