"use client";

import {
  ArrowLeft,
  AlertTriangle,
  CheckCircle2,
  Download,
  ShieldCheck,
  XCircle,
} from "lucide-react";
import type { ReactNode } from "react";
import { outline, panel, primary, type SafetyReport } from "../safety.types";
import { SafetyBadge } from "./SafetyBadge";

function Section({
  title,
  count,
  children,
}: {
  title: string;
  count?: string;
  children: ReactNode;
}) {
  return (
    <section className={panel}>
      <header className="border-b border-border p-4">
        <h2 className="text-sm font-medium">{title}</h2>
        {count && <p className="text-xs text-muted-foreground">{count}</p>}
      </header>
      <div className="p-4">{children}</div>
    </section>
  );
}

export function SafetyDetail({
  report,
  canManage,
  onBack,
}: {
  report: SafetyReport;
  canManage: boolean;
  onBack: () => void;
}) {
  const fields = [
    ["Job Description", report.description],
    ["Scope of Work", report.scope],
    ["Weather Summary", report.weather],
    ["Temperature", report.temperature],
    ["Wind", report.wind],
    ["Site Conditions", report.conditions],
  ];
  return (
    <div style={{ display: "grid", gap: 20 }}>
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-2">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Back / Safety / {report.number}
          </button>
          <h1 className="flex items-center gap-2 text-xl font-semibold">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
              <ShieldCheck className="size-4" />
            </span>
            {report.description || report.job.name}
          </h1>
          <p className="text-sm text-muted-foreground">
            {report.job.number} · {report.job.customer} · {report.job.site} ·{" "}
            {report.date}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <button className={outline} disabled>
            <Download className="size-4" />
            Export
          </button>
          <SafetyBadge value={report.status} />
          {report.pendingSignature && <SafetyBadge value="Pending Signature" />}
        </div>
      </header>
      <Section title="Job Information">
        <div className="grid grid-cols-1 md:grid-cols-2" style={{ gap: 20 }}>
          {fields.map(([label, value]) => (
            <div key={label}>
              <p className="mb-1 text-xs text-muted-foreground">{label}</p>
              <p className="text-sm whitespace-pre-wrap">{value || "—"}</p>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Work Steps" count={`${report.steps.length} step(s)`}>
        <div style={{ display: "grid", gap: 8 }}>
          {report.steps.map((step, index) => (
            <div
              key={step.id}
              className="flex gap-3 rounded-lg border border-border p-3"
            >
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary/10 text-xs text-primary">
                {index + 1}
              </span>
              <div>
                <p className="text-sm">{step.description}</p>
                <p className="text-xs text-muted-foreground">
                  Role: {step.role}
                </p>
                <p className="text-xs text-muted-foreground">
                  Controls: {step.controls}
                </p>
              </div>
            </div>
          ))}
          {!report.steps.length && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No work steps recorded.
            </p>
          )}
        </div>
      </Section>
      <Section
        title="Hazard Identification"
        count={`${report.hazards.length} hazard(s)`}
      >
        <div style={{ display: "grid", gap: 8 }}>
          {report.hazards.map((hazard) => (
            <div
              key={hazard.id}
              className="rounded-lg border border-border p-3"
            >
              <p className="text-sm">{hazard.name}</p>
              <p className="text-xs text-muted-foreground">
                {hazard.description}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                <span className="text-muted-foreground">Initial:</span>
                {hazard.initial}
                <SafetyBadge value={hazard.initialBand} />
                <span className="text-muted-foreground">Residual:</span>
                {hazard.residual}
                <SafetyBadge value={hazard.residualBand} />
              </div>
            </div>
          ))}
          {!report.hazards.length && (
            <p className="py-8 text-center text-sm text-muted-foreground">
              No hazards recorded.
            </p>
          )}
        </div>
      </Section>
      <Section
        title="Crew Acknowledgments"
        count={`${report.acknowledgments.length} acknowledgment(s)`}
      >
        {report.acknowledgments.map((ack) => (
          <div
            key={ack.id}
            className="flex justify-between border-b border-border p-3 text-sm last:border-0"
          >
            <span>{ack.name}</span>
            <span className="text-muted-foreground">{ack.date}</span>
          </div>
        ))}
        {!report.acknowledgments.length && (
          <div className="flex flex-col items-center gap-2 py-14 text-center">
            <span className="mb-2 grid size-12 place-items-center rounded-xl border border-border">
              <CheckCircle2 className="size-5 text-muted-foreground" />
            </span>
            <p className="text-sm">No acknowledgments yet</p>
            <p className="max-w-sm text-xs text-muted-foreground">
              Crew members must acknowledge the JSA before supervisor review.
            </p>
          </div>
        )}
      </Section>
      {canManage && report.status === "Awaiting Supervisor Review" && (
        <Section title="Supervisor Review">
          <div className="flex flex-wrap gap-2">
            <button
              className={primary}
              disabled
              title="Review API integration pending"
            >
              <CheckCircle2 className="size-4" />
              Approve &amp; Sign
            </button>
            <button className={outline} disabled>
              <AlertTriangle className="size-4" />
              Request Revision
            </button>
            <button className={`${primary} bg-red-600 text-white`} disabled>
              <XCircle className="size-4" />
              Reject
            </button>
          </div>
        </Section>
      )}
    </div>
  );
}
