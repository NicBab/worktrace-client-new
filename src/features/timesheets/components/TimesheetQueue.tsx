import {
  Clock,
  Download,
  AlertCircle,
  FileText,
  CheckCircle2,
  Search,
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, compactField } from "@/components/ui/WorkspaceTable";
const metrics = [
  { label: "Awaiting Approval", icon: AlertCircle },
  { label: "Returned", icon: FileText },
  { label: "Approved", icon: CheckCircle2 },
  { label: "Approved Hours", icon: Clock },
];
const filters = [
  "Employee",
  "Customer",
  "Project",
  "Job #",
  "Pay period",
  "Approval status",
];
export function TimesheetQueue() {
  return (
    <section className="space-y-5">
      <PageHeader
        title="Timesheets"
        description="Weekly employee timesheets — review, approve, and export hours for payroll and job costing."
        breadcrumbs={["Timesheets"]}
        icon={<Clock className="size-4" />}
      />
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {metrics.map(({ label, icon: Icon }) => (
          <div key={label} className="wt-surface p-4">
            <div className="flex items-center justify-between gap-2 text-xs text-muted-foreground">
              {label}
              <Icon className="size-4 text-primary" />
            </div>
            <p className="mt-2 text-xl font-semibold">—</p>
          </div>
        ))}
      </div>
      <fieldset
        disabled
        className="wt-surface space-y-3 p-3"
        aria-label="Timesheet filters (not connected)"
      >
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-48 flex-1">
            <Search className="absolute left-3 top-2.5 size-4 text-muted-foreground" />
            <input
              aria-label="Search timesheets"
              placeholder="Search by employee, timesheet #, job #, customer…"
              className={`${compactField} w-full pl-9`}
            />
          </div>
          <label className="text-xs text-muted-foreground">
            Sort{" "}
            <select className={compactField}>
              <option>Week</option>
            </select>
          </label>
          <button
            type="button"
            aria-label="Sort direction"
            className={compactField}
          >
            <ArrowDown className="size-4" />
          </button>
          <button
            type="button"
            className={`${compactField} inline-flex items-center gap-2`}
          >
            <Download className="size-4" />
            Export
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 xl:grid-cols-6">
          {filters.map((label) => (
            <select
              key={label}
              aria-label={label}
              className={`${compactField} min-w-0`}
            >
              <option>{label}</option>
            </select>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <input type="date" aria-label="From date" className={compactField} />
          to
          <input type="date" aria-label="To date" className={compactField} />
          <button
            type="button"
            className="ml-auto inline-flex items-center gap-1"
          >
            <X className="size-4" />
            Clear Filters
          </button>
        </div>
      </fieldset>
      <SectionCard title="Timesheet Queue">
        <div className="px-4 py-12 text-center text-sm text-muted-foreground">
          Timesheet records and approval actions will be available when this
          module is connected.
        </div>
        <footer className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-muted-foreground">
          <span>No connected records</span>
          <div className="flex gap-2">
            <button disabled aria-label="Previous page">
              <ChevronLeft className="size-4" />
            </button>
            <button disabled aria-label="Next page">
              <ChevronRight className="size-4" />
            </button>
          </div>
        </footer>
      </SectionCard>
    </section>
  );
}
