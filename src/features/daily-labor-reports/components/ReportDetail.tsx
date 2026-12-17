"use client";

import {
  ArrowLeft,
  Clock,
  Download,
  FileText,
  Package,
  Plus,
  Wrench,
} from "lucide-react";
import { useState } from "react";
import { outline, panel, type LaborReport } from "../dlr.types";

const workFields = [
  "Work Summary",
  "Progress Notes",
  "Tasks Completed",
  "Tasks Remaining",
  "Issues Discovered",
  "Next Planned Activity",
  "Customer-Visible Notes",
  "Internal Notes",
];
const weatherFields = [
  "Condition",
  "Temperature",
  "Wind",
  "Precipitation",
  "Ground Conditions",
  "Visibility",
];
const sections = [
  {
    title: "Labor Entries",
    empty: "No labor entries",
    hint: "Add labor entries for each worker.",
    action: "Add Labor Entry",
    icon: Clock,
  },
  {
    title: "Materials",
    empty: "No materials",
    hint: "Record materials used on this job.",
    action: "Add Material",
    icon: Package,
  },
  {
    title: "Equipment",
    empty: "No equipment",
    hint: "Record equipment used on this job.",
    action: "Add Equipment",
    icon: Wrench,
  },
  {
    title: "Delays & Downtime",
    empty: "No delays",
    hint: "Record delays and downtime.",
    action: "Add Delay",
    icon: Clock,
  },
];

function EditableFields({
  labels,
  weather = false,
}: {
  labels: string[];
  weather?: boolean;
}) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [editing, setEditing] = useState<string | null>(null);
  return (
    <div
      className={`grid gap-4 p-4 ${weather ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}
    >
      {labels.map((label, index) => (
        <div
          key={label}
          className={!weather && index < 2 ? "sm:col-span-2" : ""}
        >
          <p className="text-xs text-muted-foreground">{label}</p>
          <div className="flex items-start justify-between gap-2">
            {editing === label ? (
              <textarea
                autoFocus
                className="w-full rounded-md border border-border bg-background p-2 text-sm"
                value={values[label] ?? ""}
                onChange={(event) =>
                  setValues((previous) => ({
                    ...previous,
                    [label]: event.target.value,
                  }))
                }
              />
            ) : (
              <p className="whitespace-pre-wrap text-sm">
                {values[label] || "—"}
              </p>
            )}
            <button
              className="text-xs text-primary"
              onClick={() => setEditing(editing === label ? null : label)}
            >
              {editing === label ? "Done" : "Edit"}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export function ReportDetail({
  report,
  onBack,
}: {
  report: LaborReport;
  onBack: () => void;
}) {
  return (
    <div className="space-y-5">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-2">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            <ArrowLeft className="size-3" />
            Back / Daily Labor Reports / {report.number}
          </button>
          <h1 className="flex items-center gap-2 text-xl font-semibold">
            <FileText className="size-5 text-primary" />
            {report.number} — Daily Labor Report
          </h1>
          <p className="text-xs text-muted-foreground">
            {report.job.number} · {report.job.customer} · {report.job.site} ·{" "}
            {report.date}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className={outline} disabled title="PDF integration pending">
            <Download className="size-4" />
            Export
          </button>
          <span className="rounded-md bg-muted px-2 py-1 text-xs text-muted-foreground">
            • {report.status}
          </span>
        </div>
      </header>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[
          ["Total Labor Hours", report.hours],
          ["Headcount", report.crew],
          ["Materials", 0],
          ["Equipment", 0],
        ].map(([label, value]) => (
          <div key={label} className={`${panel} p-4`}>
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-1 text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <section className={panel}>
        <h2 className="border-b border-border p-4 text-sm font-medium">
          Work Performed
        </h2>
        <EditableFields labels={workFields} />
      </section>
      {sections.map(({ title, empty, hint, action, icon: Icon }) => (
        <section key={title} className={panel}>
          <header className="border-b border-border p-4">
            <h2 className="text-sm font-medium">{title}</h2>
            <p className="text-xs text-muted-foreground">
              0{" "}
              {title === "Labor Entries"
                ? "entry(s) · 0 total hours"
                : title === "Delays & Downtime"
                  ? "delay(s)"
                  : "item(s)"}
            </p>
          </header>
          <div className="flex flex-col items-center justify-center gap-2 py-14 text-center">
            <span className="grid size-11 place-items-center rounded-xl border border-border text-muted-foreground">
              <Icon className="size-5" />
            </span>
            <p className="text-sm">{empty}</p>
            <p className="text-xs text-muted-foreground">{hint}</p>
          </div>
          <footer className="p-4">
            <button
              className={outline}
              disabled
              title="Entry integration pending"
            >
              <Plus className="size-4" />
              {action}
            </button>
          </footer>
        </section>
      ))}
      <section className={panel}>
        <h2 className="border-b border-border p-4 text-sm font-medium">
          Weather &amp; Site Conditions
        </h2>
        <EditableFields labels={weatherFields} weather />
        <p className="px-4 pb-4 text-xs text-muted-foreground">
          Source: manual
        </p>
      </section>
    </div>
  );
}
