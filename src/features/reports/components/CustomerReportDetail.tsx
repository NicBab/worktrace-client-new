"use client";
import {
  ShieldCheck,
  FileText,
  Eye,
  Download,
  Printer,
  History,
} from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, DataTable } from "@/components/ui/WorkspaceTable";
import { RecordFields, recordOutline } from "@/components/ui/RecordPanel";
import { CustomerReportSignature } from "./CustomerReportSignature";
import type {
  CustomerReport,
  CustomerSignature,
} from "../customer-reports.types";
import { ReportStatus } from "./CustomerReportStatus";
export function CustomerReportDetail({
  report,
  onBack,
  onView,
  onDownload,
  onPrint,
  onSign,
}: {
  report: CustomerReport;
  onBack: () => void;
  onView?: () => void;
  onDownload?: () => void;
  onPrint?: () => void;
  onSign?: (signature: CustomerSignature) => Promise<void>;
}) {
  const safety = report.kind === "safety";
  const Icon = safety ? ShieldCheck : FileText;
  const signed = /^(signed|approved|accepted|completed)$/i.test(report.approval.trim());
  return (
    <div className="max-w-6xl space-y-4">
      <PageHeader
        title={
          report.number +
          " — " +
          (safety ? "Safety Report (JSA)" : "Daily Labor Report")
        }
        description={[report.jobNumber, report.customer, report.site]
          .filter(Boolean)
          .join(" · ")}
        breadcrumbs={["Documents", report.number]}
        icon={<Icon className="size-4" />}
        onBack={onBack}
        actions={
          <>
            <button
              type="button"
              className={recordOutline}
              disabled={!onView}
              onClick={onView}
            >
              <Eye className="size-4" />
              View PDF
            </button>
            <button
              type="button"
              className={recordOutline}
              disabled={!onDownload}
              onClick={onDownload}
            >
              <Download className="size-4" />
              Download
            </button>
            <button
              type="button"
              className={recordOutline}
              disabled={!onPrint}
              onClick={onPrint}
            >
              <Printer className="size-4" />
              Print
            </button>
          </>
        }
      />
      <section className="wt-surface">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border p-4">
          <h2 className="text-sm font-medium">Customer Sign-Off</h2>
          <ReportStatus value={report.approval} />
        </header>
        {!signed && report.canSign && onSign ? (
          <CustomerReportSignature onSign={onSign} />
        ) : (
          <div className="flex gap-3 p-4">
            <ShieldCheck className="size-5 shrink-0 text-muted-foreground" />
            <div>
              <p className="text-sm font-medium">{report.approval}</p>
              <p className="mt-1 text-xs text-muted-foreground">
                {signed
                  ? "The customer decision has been recorded."
                  : report.canSign
                    ? "Signature submission is not connected."
                  : "Your portal account is not authorized to sign this report. Contact your administrator to have an authorized representative complete the sign-off."}
              </p>
            </div>
          </div>
        )}
      </section>
      <section className="wt-surface">
        <header className="flex flex-wrap items-center justify-between gap-2 border-b border-border p-4">
          <div>
            <h2 className="text-sm font-medium">
              {safety ? "Job Safety Analysis" : "Daily Labor Report"}
            </h2>
            <p className="text-xs text-muted-foreground">
              {[report.workDate, report.site].filter(Boolean).join(" · ")}
            </p>
          </div>
          <ReportStatus value={report.status} />
        </header>
        <RecordFields
          columns={4}
          fields={[
            { label: "REPORT DATE", value: report.workDate },
            { label: "JOB / PROJECT", value: report.jobNumber },
            { label: "CUSTOMER", value: report.customer },
            { label: "PROJECT", value: report.project },
            { label: "SITE", value: report.site },
            { label: "CREW", value: report.crew },
            { label: "EMPLOYEE / FOREMAN", value: report.employee },
            { label: "FIELD SUPERVISOR", value: report.supervisor },
            ...(safety
              ? [
                  { label: "HIGHEST RISK", value: report.highestRisk ? <ReportStatus value={report.highestRisk} /> : "—" },
                  {
                    label: "CRITICAL HAZARD",
                    value:
                      report.criticalHazard === undefined
                        ? "—"
                        : report.criticalHazard
                          ? "Yes"
                          : "No",
                  },
                ]
              : []),
            { label: "VERSION", value: report.version },
          ]}
        />
      </section>
      {[
        {
          label: safety ? "Job Description" : "Work Performed",
          value: report.description,
        },
        { label: "Scope of Work", value: report.scopeOfWork },
        { label: "Site Conditions", value: report.siteConditions },
      ].map(({ label, value }) => (
        <SectionCard key={label} title={label}>
          <p className="whitespace-pre-wrap break-words p-4 text-sm">
            {value ?? "—"}
          </p>
        </SectionCard>
      ))}
      {!safety && (
        <SectionCard title="Labor Hours">
          <DataTable
            data={[...(report.hours ?? [])]}
            columns={[
              {
                key: "description",
                header: "Description",
                render: (r) => r.description,
              },
              { key: "regular", header: "Regular", render: (r) => r.regular },
              { key: "overtime", header: "OT", render: (r) => r.overtime },
              { key: "doubleTime", header: "DT", render: (r) => r.doubleTime },
            ]}
            empty={
              <p className="p-4 text-sm text-muted-foreground">
                {report.hours
                  ? "No labor entries"
                  : "Labor entries unavailable"}
              </p>
            }
          />
        </SectionCard>
      )}
      <SectionCard title="Audit Trail">
        <p className="px-4 pt-3 text-xs text-muted-foreground">
          Every customer decision recorded on this document
        </p>
        {report.audit?.length ? (
          report.audit.map((a) => (
            <div
              key={a.id}
              className="flex justify-between gap-2 border-b border-border p-4 text-sm last:border-b-0"
            >
              <span>
                {a.name} · {a.decision}
              </span>
              <span className="text-muted-foreground">{a.date}</span>
            </div>
          ))
        ) : (
          <p className="flex gap-2 p-4 text-sm text-muted-foreground">
            <History className="size-4" />
            {report.audit
              ? "No signatures captured yet."
              : "Signature history unavailable."}
          </p>
        )}
      </SectionCard>
    </div>
  );
}
