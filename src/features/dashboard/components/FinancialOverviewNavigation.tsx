import Link from "next/link";
import {
  ChevronRight,
  ClipboardCheck,
  CreditCard,
  DollarSign,
  FilePlus,
  FileText,
  Receipt,
  RefreshCw,
  TrendingUp,
} from "lucide-react";

const cards = [
  {
    title: "Estimates",
    description: "Create quotes, track approvals",
    icon: FileText,
    href: "/financial/estimates",
  },
  {
    title: "Change Orders",
    description: "Manage scope changes",
    icon: FilePlus,
    href: "/financial/change-orders",
  },
  {
    title: "Billing Review",
    description: "Approve billable charges",
    icon: ClipboardCheck,
    href: "/financial/billing-review",
  },
  {
    title: "Invoices",
    description: "Generate and send invoices",
    icon: Receipt,
    href: "/financial/invoices",
  },
  {
    title: "Payments",
    description: "Track and allocate payments",
    icon: CreditCard,
    href: "/financial/payments",
  },
  {
    title: "Job Costing",
    description: "Analyze project profitability",
    icon: TrendingUp,
  },
  {
    title: "Rate Books",
    description: "Manage pricing rules",
    icon: DollarSign,
  },
  {
    title: "Financial Settings",
    description: "Configure billing defaults",
    icon: RefreshCw,
    href: "/admin/financial-settings",
  },
];

export function FinancialOverviewNavigation() {
  return (
    <nav
      aria-label="Financial modules"
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4"
    >
      {cards.map(({ title, description, icon: Icon, href }) => {
        const content = (
          <>
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary ring-1 ring-primary/15">
              <Icon className="size-5" aria-hidden="true" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium">{title}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {description}
              </p>
            </div>
            <ChevronRight
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          </>
        );
        const className = "wt-surface flex items-center gap-3 p-4 text-left";
        return href ? (
          <Link
            key={title}
            href={href}
            className={`${className} hover:border-primary/40 hover:bg-accent/30 wt-focus-ring`}
          >
            {content}
          </Link>
        ) : (
          <div
            key={title}
            aria-disabled="true"
            title="Not implemented yet"
            className={`${className} cursor-not-allowed`}
          >
            {content}
          </div>
        );
      })}
    </nav>
  );
}
