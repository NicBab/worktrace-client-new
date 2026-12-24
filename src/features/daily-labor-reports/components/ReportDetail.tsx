"use client";
import { ArrowLeft, Download, FileText, Trash2 } from "lucide-react";
import { downloadCsv } from "@/lib/download-csv";
import { formatCurrency as money } from "@/lib/format-currency";
import { formatDateLabel } from "@/lib/date";
import { ReportReviewPanel } from "@/features/reports/components/ReportReviewPanel";
import { isPendingReportReview } from "@/features/reports/report-review";
import type { ReportReviewHandler } from "@/features/reports/report-review.types";
import {
  emptyDlrDetail,
  reportTotals,
  outline,
  panel,
  primary,
  type LaborReport,
  type DlrDetail,
  type DlrEmployee,
} from "../dlr.types";
import { DlrNotes } from "./DlrNotes";
import { DlrLabor } from "./DlrLabor";
import { DlrLineItems } from "./DlrLineItems";
import { DlrAccounting, DlrMileage, DlrPerDiem } from "./DlrCosts";

export function ReportDetail({
  report,
  employees = [],
  onBack,
  onUpdate,
  onDelete,
  canReview,
  onReview,
}: {
  report: LaborReport;
  employees?: DlrEmployee[];
  onBack: () => void;
  onUpdate?: (report: LaborReport) => void;
  onDelete?: () => void;
  canReview: boolean;
  onReview?: ReportReviewHandler;
}) {
  const detail = report.detail ?? emptyDlrDetail();
  const totals = reportTotals(detail, employees);
  const editable = !!onUpdate && report.status === "Draft";
  const change = (next: DlrDetail) => {
    if (!editable) return;
    const t = reportTotals(next, employees);
    onUpdate({ ...report, detail: next, hours: t.hours, crew: t.headcount });
  };
  const metrics = [
    ["Labor hours", totals.hours, totals.headcount + " crew"],
    ["Headcount", totals.headcount, ""],
    ["Miles", detail.miles, money(totals.mileage)],
    ["Per diem", money(totals.perDiem), totals.days + " day(s)"],
    ["Expenses", money(totals.expenses), detail.expenses.length + " item(s)"],
    ["Materials", detail.materials.length, ""],
    ["Equipment", detail.equipment.length, ""],
    [
      "Report total",
      money(totals.total),
      "labor + mileage + per diem + expenses",
    ],
  ];
  const itemSections = [
    {
      key: "materials",
      title: "Materials",
      empty: "No materials recorded yet.",
      action: "Add Material",
      count: "item(s)",
      valueLabel: "Quantity",
    },
    {
      key: "equipment",
      title: "Equipment",
      empty: "No equipment recorded yet.",
      action: "Add Equipment",
      count: "item(s)",
      valueLabel: "Quantity",
    },
    {
      key: "delays",
      title: "Delays & Downtime",
      empty: "No delays recorded yet.",
      action: "Add Delay",
      count: "delay(s)",
      valueLabel: "Minutes",
    },
  ] as const;
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            <ArrowLeft className="size-3" /> Back / Daily Labor Reports /{" "}
            {report.number}
          </button>
          <h1 className="flex items-center gap-2 text-xl font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
              <FileText className="size-4" />
            </span>
            {report.number} — Daily Labor Report
          </h1>
          <p className="text-xs text-muted-foreground">
            {report.job.number} · {report.job.customer} ·{" "}
            {report.job.site || "—"} · {formatDateLabel(report.date)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button
            className={outline}
            onClick={() =>
              downloadCsv(report.number + ".csv", [
                ["Report", report.number],
                ["Job", report.job.number],
                ["Customer", report.job.customer],
                ["Site", report.job.site],
                ["Date", report.date],
                ["Status", report.status],
                ["Description", detail.description],
                ...Object.entries(detail.work),
                [
                  "Employee",
                  "Hours",
                  "Job code",
                  "Hourly rate",
                  "Per diem days",
                  "Per diem rate",
                ],
                ...detail.labor.map((row) => {
                  const e = employees.find((e) => e.id === row.employeeId);
                  return [
                    e?.name ?? "",
                    row.hours,
                    e?.jobCode ?? "",
                    e?.rate ?? 0,
                    detail.perDiemDays[row.employeeId] ?? 0,
                    e?.perDiemRate ?? 0,
                  ];
                }),
                ...itemSections.flatMap(({ key, title, valueLabel }) => [
                  [title, valueLabel],
                  ...detail[key].map((row) => [row.description, row.value]),
                ]),
                ["Expenses", "Amount"],
                ...detail.expenses.map((row) => [row.description, row.value]),
                ["Miles", detail.miles],
                ["Mileage rate", detail.mileageRate],
                ["Labor total", totals.labor],
                ["Mileage total", totals.mileage],
                ["Per diem total", totals.perDiem],
                ["Expenses total", totals.expenses],
                ["Report total", totals.total],
              ])
            }
          >
            <Download className="size-4" /> Export
          </button>
          <span className="rounded-md border border-border bg-muted/40 px-2 py-1 text-xs text-muted-foreground">
            • {report.status}
          </span>
          {editable && onDelete && (
            <button
              className={outline}
              onClick={() => {
                if (window.confirm("Delete this draft report?")) onDelete();
              }}
            >
              <Trash2 className="size-4" /> Delete draft
            </button>
          )}
        </div>
      </header>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
        {metrics.map(([label, value, hint]) => (
          <div className={panel + " min-w-0 p-3"} key={label}>
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 text-lg font-semibold">{value}</p>
            {hint && (
              <p
                className="mt-1 truncate text-xs text-muted-foreground"
                title={String(hint)}
              >
                {hint}
              </p>
            )}
          </div>
        ))}
      </div>
      <DlrNotes detail={detail} editable={editable} onChange={change} />
      <DlrLabor
        detail={detail}
        employees={employees}
        editable={editable}
        onChange={change}
      />
      {itemSections.map(({ key, title, empty, action, count, valueLabel }) => (
        <DlrLineItems
          key={key}
          title={title}
          subtitle={detail[key].length + " " + count}
          empty={empty}
          action={action}
          items={detail[key]}
          valueLabel={valueLabel}
          editable={editable}
          onChange={(items) => change({ ...detail, [key]: items })}
        />
      ))}
      <DlrMileage
        detail={detail}
        employees={employees}
        editable={editable}
        onChange={change}
      />
      <DlrPerDiem
        detail={detail}
        employees={employees}
        editable={editable}
        onChange={change}
      />
      <DlrLineItems
        title="Expenses"
        subtitle="Job costs incurred on site — fuel, materials, meals, lodging."
        empty="No expenses on this report yet."
        action="Add"
        items={detail.expenses}
        valueLabel="Amount ($)"
        total={money(totals.expenses)}
        editable={editable}
        onChange={(expenses) => change({ ...detail, expenses })}
      />
      <DlrAccounting detail={detail} employees={employees} />
      {canReview &&
        (isPendingReportReview(report.status) ||
          !!report.approvalHistory?.length) && (
          <ReportReviewPanel
            status={report.status}
            history={report.approvalHistory}
            approvalLabel="Approve labor report"
            onReview={onReview}
          />
        )}
      {editable && (
        <div className="flex justify-end">
          <button
            className={primary}
            onClick={() =>
              onUpdate({ ...report, status: "Awaiting Supervisor Review" })
            }
          >
            Submit for Review
          </button>
        </div>
      )}
    </div>
  );
}
