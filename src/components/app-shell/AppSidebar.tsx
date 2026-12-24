"use client";

import { useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Circle,
  Radio,
  Users,
  FolderKanban,
  Package,
  Warehouse,
  Truck,
  Car,
  Receipt,
  FolderOpen,
  Tags,
  ScrollText,
  LayoutDashboard,
  ClipboardList,
  UsersRound,
  Wrench,
  Hammer,
  FileText,
  FilePlus,
  ClipboardCheck,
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
import { useAppearance } from "@/hooks/useTheme";
import { setAppearance } from "@/lib/appearance";

const compactLabels: Record<string, string> = {
  "Daily Labor Reports": "Labor Reports",
  "Roles & Permissions": "Roles",
  "Financial Settings": "Financial",
  "Company Settings": "Company",
  "Document Categories": "Categories",
  "Customer Portal": "Customers",
  "Employee Portal": "Employees",
  "Purchase Orders": "Purchases",
  "Document Analytics": "Doc Analytics",
  "Enterprise Platform": "Enterprise",
  Administration: "Admin",
};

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
  Overview: Circle,
  Estimates: FileText,
  "Change Orders": FilePlus,
  "Billing Review": ClipboardCheck,
  Invoices: Receipt,
  Payments: CreditCard,
  "Credit Memos": Receipt,
  Expenses: Receipt,
  "Job Costing": Circle,
  "Rate Books": Circle,
  Documents: FolderOpen,
  Analytics: ChartNoAxesColumn,
  "Document Analytics": ChartNoAxesColumn,
  "Customer Portal": Globe,
  "Employee Portal": HardHat,
  Team: UsersRound,
  Locations: MapPin,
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
  "AI Platform": Circle,
};

const implementedPaths = new Set<string>([
  "/dashboard",
  "/admin/team",
  "/admin/crews",
  "/admin/locations",
  "/admin/roles",
  "/admin/financial-settings",
  "/admin/settings",
  "/admin/appearance",
  "/admin/subscription",
  "/admin/audit-log",
  "/customers",
  "/work-orders",
  "/dispatch",
  "/projects",
  "/daily-labor-reports",
  "/safety",
  "/timesheets",
  "/inventory",
  "/warehouses",
  "/vendors",
  "/purchase-orders",
  "/assets",
  "/fleet",
  "/maintenance",
  "/tool-checkout",
  "/financial/estimates",
  "/financial/expenses",
  "/financial/rate-books",
  // "/financial/change-orders",
  // "/financial/billing-review",
  // "/financial/invoices",
  // "/financial/payments",
  // "/financial/credit-memos",
  "/portal",
  "/employee",
]);

export function AppSidebar({
  onNavigate,
  mobile = false,
}: {
  onNavigate: () => void;
  mobile?: boolean;
}) {
  const pathname = usePathname();

  const activePath = navigation
    .flatMap((section) => [...section.items])
    .filter(
      (item) => pathname === item.path || pathname.startsWith(`${item.path}/`),
    )
    .sort((a, b) => b.path.length - a.path.length)[0]?.path;

  const activeSection = navigation.find((section) =>
    section.items.some((item) => item.path === activePath),
  )?.label;

  const [openSections, setOpenSections] = useState<Record<string, boolean>>(
    () => (activeSection ? { [activeSection]: true } : {}),
  );

  const [previousActiveSection, setPreviousActiveSection] =
    useState(activeSection);

  const { sidebar } = useAppearance();
  const collapsed = !mobile && sidebar === "collapsed";
  const compact = !mobile && sidebar === "compact";

  if (activeSection !== previousActiveSection) {
    setPreviousActiveSection(activeSection);

    if (activeSection) {
      setOpenSections((previous) => ({
        ...previous,
        [activeSection]: true,
      }));
    }
  }

  function renderItem(item: { label: string; path: string }) {
    const Icon = icons[item.label] ?? Circle;

    const active =
      item.path === "/dashboard"
        ? pathname === "/dashboard"
        : activePath === item.path;

    const className = `group flex h-9 items-center gap-2.5 rounded-lg px-2.5 text-sm font-medium transition-colors ${
      collapsed ? "justify-center px-0" : ""
    } ${
      active
        ? "bg-primary/10 text-primary"
        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
    }`;

    const content = (
      <>
        <Icon className="size-4 shrink-0" />
        {!collapsed && (
          <span className="flex-1 truncate">
            {compact ? (compactLabels[item.label] ?? item.label) : item.label}
          </span>
        )}
      </>
    );

    return implementedPaths.has(item.path) ? (
      <Link
        key={item.path}
        href={item.path}
        onClick={onNavigate}
        aria-current={active ? "page" : undefined}
        aria-label={item.label}
        title={collapsed || compact ? item.label : undefined}
        className={className}
      >
        {content}
      </Link>
    ) : (
      <span
        key={item.path}
        aria-disabled="true"
        aria-label={item.label}
        title={`${item.label} — Not implemented in foundation`}
        className={className}
      >
        {content}
      </span>
    );
  }

  return (
    <aside
      className={`flex h-full shrink-0 flex-col border-r border-sidebar-border bg-sidebar ${
        collapsed ? "w-[60px]" : compact ? "w-44" : "w-60"
      }`}
    >
      <div
        className={`flex h-14 shrink-0 items-center border-b border-sidebar-border ${
          collapsed || compact ? "justify-center" : "px-3"
        }`}
      >
        <Logo showText={!collapsed && !compact} />
      </div>

      <nav
        aria-label="Primary"
        className="flex-1 space-y-2 overflow-y-auto px-2 py-3"
      >
        <div className="space-y-0.5 pb-1">
          {renderItem({
            label: "Dashboard",
            path: "/dashboard",
          })}
        </div>

        {navigation.map((section) => {
          const isOpen = collapsed || !!openSections[section.label];

          return (
            <div key={section.label} className="space-y-0.5">
              {!collapsed && (
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-label={section.label}
                  title={compact ? section.label : undefined}
                  onClick={() =>
                    setOpenSections((previous) => ({
                      ...previous,
                      [section.label]: !previous[section.label],
                    }))
                  }
                  className={`flex h-8 w-full items-center justify-between gap-2 rounded-lg px-2.5 text-[10px] font-semibold uppercase tracking-wider transition-colors ${
                    activeSection === section.label
                      ? "text-primary"
                      : "text-muted-foreground/70 hover:bg-sidebar-accent hover:text-foreground"
                  }`}
                >
                  <span className="truncate">
                    {compact
                      ? (compactLabels[section.label] ?? section.label)
                      : section.label}
                  </span>

                  {isOpen ? (
                    <ChevronDown className="size-3.5 shrink-0" />
                  ) : (
                    <ChevronRight className="size-3.5 shrink-0" />
                  )}
                </button>
              )}

              {collapsed && section.label === "Portal" && (
                <div className="my-1 border-t border-sidebar-border" />
              )}

              {isOpen && section.items.map(renderItem)}
            </div>
          );
        })}
      </nav>

      {!collapsed && !compact && (
        <div className="hidden shrink-0 border-t border-sidebar-border lg:block">
          <div className="flex items-center gap-3 overflow-hidden whitespace-nowrap border-b border-sidebar-border px-2 py-2 text-xs text-muted-foreground">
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

          <p className="px-2 py-4 text-center text-xs text-muted-foreground">
            No favorites yet
          </p>
        </div>
      )}

      <div className="hidden shrink-0 border-t border-sidebar-border p-2 lg:block">
        <button
          type="button"
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          onClick={() =>
            setAppearance({ sidebar: collapsed ? "expanded" : "collapsed" })
          }
          className="flex h-9 w-full items-center gap-2.5 rounded-lg px-2.5 text-sm text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-foreground"
        >
          {collapsed ? (
            <ChevronRight className="mx-auto size-4" />
          ) : (
            <>
              <ChevronLeft className="size-4" />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
