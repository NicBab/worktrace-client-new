"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Clock, FileText, ShieldCheck, Plus } from "lucide-react";
import { CreateFieldReportDialog } from "@/features/reports/components/CreateFieldReportDialog";
import { EmployeeTimesheetEditor } from "@/features/timesheets/components/EmployeeTimesheetEditor";
import { EmployeeDailyLaborReportEditor } from "@/features/daily-labor-reports/components/EmployeeDailyLaborReportEditor";
import { EmployeeSafetyReportEditor } from "@/features/safety/components/EmployeeSafetyReportEditor";
import { Button } from "@/components/ui/Button";
import { EmployeeReportTable } from "@/features/reports/components/EmployeeReportTable";
import { useEmployeeReports } from "@/features/reports/hooks/useEmployeeReports";
import type { ReportKind } from "@/features/reports/report.types";

const tabs = [
  {
    kind: "dlr",
    label: "Daily Labor Reports",
    icon: FileText,
    action: "New DLR",
  },
  {
    kind: "safety",
    label: "Safety Reports",
    icon: ShieldCheck,
    action: "New Safety Report",
  },
  {
    kind: "timesheets",
    label: "Timesheets",
    icon: Clock,
    action: "New timesheet",
  },
] as const;

export function EmployeeReports() {
  return (
    <Suspense fallback={null}>
      <EmployeeReportsContent />
    </Suspense>
  );
}

function EmployeeReportsContent() {
  const search = useSearchParams();
  const router = useRouter();

  const kind: ReportKind =
    tabs.find((tab) => tab.kind === search.get("tab"))?.kind ??
    "dlr";

  const [pending, setPending] = useState<string | null>(null);
  const gateway = useEmployeeReports();
  const { records, connected } = gateway;
  const [creating, setCreating] = useState(false);

  const allRecords = records;
  const view = tabs.find((t) => t.kind === kind)!;

  function select(next: ReportKind) {
    setPending(null);
    setCreating(false);

    router.push(`/employee/reports?tab=${next}`, {
      scroll: false,
    });
  }

  function open(id: string) {
    setPending(id);
  }

  if (pending && kind !== "timesheets") {
    const Editor =
      kind === "dlr"
        ? EmployeeDailyLaborReportEditor
        : EmployeeSafetyReportEditor;

    return (
      <Editor
        key={pending}
        report={allRecords.find((r) => r.id === pending)}
        onBack={() => setPending(null)}
        onDelete={
          gateway.deleteDraft
            ? async (id) => {
                await gateway.deleteDraft!(id);
                setPending(null);
              }
            : undefined
        }
      />
    );
  }

  return (
    <section className="space-y-4">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold">
            My Reports
          </h1>

          <p className="mt-1 text-sm text-muted-foreground">
            Daily labor reports, safety reports, and weekly timesheets.
          </p>
        </div>

        <Button
          className="gap-2"
          onClick={() =>
            kind === "timesheets"
              ? setPending("new")
              : setCreating(true)
          }
        >
          <Plus className="size-4" />
          {view.action}
        </Button>
      </header>

      <nav
        aria-label="Report views"
        className="flex flex-wrap gap-2"
      >
        {tabs.map(({ kind: key, label, icon: Icon }) => (
          <button
            key={key}
            type="button"
            aria-pressed={kind === key}
            onClick={() => select(key)}
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm ${
              kind === key
                ? "border-primary/40 bg-primary/10 text-primary"
                : "border-border text-muted-foreground hover:bg-accent"
            }`}
          >
            <Icon className="size-4" />
            {label}
          </button>
        ))}
      </nav>

      {pending ? (
        <EmployeeTimesheetEditor
          key={pending}
          report={allRecords.find((r) => r.id === pending)}
          onBack={() => setPending(null)}
        />
      ) : (
        <EmployeeReportTable
          key={kind}
          kind={kind}
          records={allRecords.filter((r) => r.kind === kind)}
          connected={connected}
          onOpen={open}
        />
      )}

      {creating && kind !== "timesheets" && (
        <CreateFieldReportDialog
          kind={kind}
          jobs={gateway.jobs}
          onClose={() => setCreating(false)}
          onCreate={
            gateway.createDraft
              ? async (job) => {
                  await gateway.createDraft!(kind, job);
                  setPending(null);
                }
              : undefined
          }
        />
      )}
    </section>
  );
}