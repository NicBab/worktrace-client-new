"use client";

import { useState } from "react";
import { ArrowLeft, Plus, Download, Trash2 } from "lucide-react";
import { Panel, Field, field, outline } from "@/components/ui/ReportEditorUI";
import type {
  FieldReportEditorProps,
  FieldReportDefinition,
  ReportRows,
} from "@/features/reports/field-report.types";

export function FieldReportForm({
  definition,
  report,
  onBack,
  onDelete,
}: FieldReportEditorProps & { definition: FieldReportDefinition }) {
  const { icon: Icon, Summary } = definition;
  const [values, setValues] = useState<Record<string, string>>(
    () => definition.initialValues?.(report) ?? {},
  );
  const [editing, setEditing] = useState<string | null>(null);
  const [rows, setRows] = useState<ReportRows>({});
  const [job, setJob] = useState(report?.job || "");
  const locked =
    !!report &&
    !["Draft", "Returned for Correction", "Rejected"].includes(report.status);
  function fields(names: readonly string[], cols: string, wideCount = 0) {
    return (
      <div className={`grid gap-5 p-4 ${cols}`}>
        {names.map((name, i) => (
          <div key={name} className={i < wideCount ? "sm:col-span-2" : ""}>
            <div className="text-xs text-muted-foreground">{name}</div>
            {editing === name ? (
              <div className="mt-1 space-y-1">
                <textarea
                  autoFocus
                  className={field}
                  value={values[name] || ""}
                  onChange={(e) =>
                    setValues((v) => ({ ...v, [name]: e.target.value }))
                  }
                />
                <button
                  className="text-xs text-primary"
                  onClick={() => setEditing(null)}
                >
                  Done
                </button>
              </div>
            ) : (
              <div className="mt-1 flex justify-between gap-2 text-sm">
                <span className="whitespace-pre-wrap">
                  {values[name] || "—"}
                </span>
                {!locked && (
                  <button
                    className="text-xs text-primary"
                    onClick={() => setEditing(name)}
                  >
                    Edit
                  </button>
                )}
              </div>
            )}
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="space-y-5">
      <header className="flex justify-between gap-3">
        <div>
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs text-muted-foreground"
          >
            <ArrowLeft size={14} /> Back / My Reports /{" "}
            {report?.number || "New report"}
          </button>
          <h2 className="mt-2 flex items-center gap-2 text-lg font-semibold">
            <Icon className="size-5 text-primary" />
            {definition.title(report)}
          </h2>
          <p className="text-sm text-muted-foreground">
            {[job, report?.customer, report?.site, report?.workDate]
              .filter(Boolean)
              .join(" · ")}
          </p>
        </div>
        <div className="flex items-start gap-2">
          <button disabled className={outline}>
            <Download size={15} />
            Export
          </button>
          <span className="rounded-md border border-border px-2 py-1 text-xs text-muted-foreground">
            {report?.status || "Draft"}
          </span>
          {report?.status === "Draft" && (
            <button
              disabled={!onDelete}
              className={outline}
              onClick={() => {
                if (onDelete && window.confirm("Delete this preview draft?"))
                  void onDelete(report.id);
              }}
            >
              <Trash2 size={15} />
              Delete draft
            </button>
          )}
        </div>
      </header>
      {report?.correctionReason && (
        <div className="rounded-lg border border-amber-500/30 bg-amber-500/10 p-3 text-sm text-amber-400">
          {report.correctionReason}
        </div>
      )}
      {!report && (
        <Field label="Work order or project #">
          <input
            className={field}
            value={job}
            onChange={(e) => setJob(e.target.value)}
          />
        </Field>
      )}
      {Summary && <Summary rows={rows} />}
      {definition.description && (
        <Panel title="Description">
          {fields(["Report Description"], "grid-cols-1")}
        </Panel>
      )}
      <Panel title={definition.primaryTitle}>
        {fields(
          definition.primaryFields,
          "sm:grid-cols-2",
          definition.widePrimaryFields,
        )}
      </Panel>
      {definition.sections.map((s) => {
        const entries = rows[s.name] || [];
        return (
          <Panel
            key={s.name}
            title={s.name}
            subtitle={entries.length + " " + s.countLabel}
          >
            {entries.length ? (
              entries.map((r, i) => (
                <div
                  key={i}
                  className="grid gap-3 border-b border-border p-4 sm:grid-cols-2"
                >
                  {s.fields.map((f) => (
                    <Field key={f} label={f}>
                      <input
                        disabled={locked}
                        className={field}
                        value={r[f] || ""}
                        onChange={(e) =>
                          setRows((old) => ({
                            ...old,
                            [s.name]: entries.map((item, j) =>
                              j === i ? { ...item, [f]: e.target.value } : item,
                            ),
                          }))
                        }
                      />
                    </Field>
                  ))}
                  <button
                    disabled={locked}
                    className="text-left text-xs text-muted-foreground"
                    onClick={() =>
                      setRows((old) => ({
                        ...old,
                        [s.name]: entries.filter((_, j) => j !== i),
                      }))
                    }
                  >
                    Remove
                  </button>
                </div>
              ))
            ) : (
              <p className="px-4 pt-4 pb-2 text-sm text-muted-foreground">
                {s.empty} yet.
              </p>
            )}
            {s.singular && !locked && (
              <div className="p-4">
                <button
                  className={outline}
                  onClick={() =>
                    setRows((old) => ({ ...old, [s.name]: [...entries, {}] }))
                  }
                >
                  <Plus size={15} />
                  Add {s.singular}
                </button>
              </div>
            )}
          </Panel>
        );
      })}
      {definition.weatherFields && (
        <Panel title="Weather & Site Conditions">
          {fields(definition.weatherFields, "sm:grid-cols-3")}
          <p className="px-4 pb-3 text-xs text-muted-foreground">
            Source: manual
          </p>
        </Panel>
      )}
      <div className="flex justify-end">
        <button
          disabled
          className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground opacity-50"
        >
          Submit for Review
        </button>
      </div>
      <p className="text-right text-xs text-muted-foreground">
        Preview only — report persistence and export are not connected.
      </p>
    </div>
  );
}
