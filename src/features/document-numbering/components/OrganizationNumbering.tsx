"use client";

import { useState } from "react";
import { Hash, Pencil, Plus } from "lucide-react";
import { recordOutline } from "@/components/ui/RecordPanel";
import type { OrganizationNumberingRecord } from "../document-numbering.types";
import { previewNumber } from "../hooks/useNumberingPreview";
import { createCustomNumberingRecord } from "../organization-numbering";
import { NumberingDialog } from "./NumberingDialog";

export function OrganizationNumbering({
  records,
  onChange,
}: {
  records: readonly OrganizationNumberingRecord[];
  onChange: (records: readonly OrganizationNumberingRecord[]) => void;
}) {
  const [editing, setEditing] = useState<OrganizationNumberingRecord | null>(
    null,
  );
  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div className="space-y-1">
          <h2 className="text-sm font-medium">Document numbering</h2>
          <p className="text-xs text-muted-foreground">
            Company-wide conventions. Each document type runs its own sequence.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Hash className="size-3.5" /> Organization
          </span>
          <button
            type="button"
            className={recordOutline + " text-xs"}
            onClick={() => setEditing(createCustomNumberingRecord())}
          >
            <Plus className="size-3.5" /> Document numbering
          </button>
        </div>
      </header>
      <div className="space-y-3 p-4">
        <p className="text-xs text-muted-foreground">
          Templates combine a prefix, optional initials, year or month, a type
          code, and a padded sequence. Employees can override the document types
          you allow them to.
        </p>
        <div className="divide-y divide-border rounded-lg border border-border">
          {records.map((record) => (
            <div
              key={record.type}
              className="flex flex-wrap items-center justify-between gap-3 px-3 py-3"
            >
              <div className="min-w-0 flex-1 space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-sm font-medium">{record.label}</h3>
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] uppercase tracking-wide ${record.isCustom ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}
                  >
                    {record.isCustom ? "Custom" : "Default"}
                  </span>
                </div>
                <p className="break-all font-mono text-xs text-muted-foreground">
                  {previewNumber(record.convention)}
                </p>
                <p className="break-all font-mono text-xs text-muted-foreground">
                  {record.convention.template}
                </p>
                {!record.allowEmployeeOverride && (
                  <p className="text-xs text-muted-foreground">
                    Employee overrides locked
                  </p>
                )}
              </div>
              <button
                type="button"
                className={recordOutline + " text-xs"}
                onClick={() => setEditing(record)}
                aria-label={"Edit " + record.label + " numbering"}
              >
                <Pencil className="size-3.5" /> Edit
              </button>
            </div>
          ))}
        </div>
      </div>
      {editing && (
        <NumberingDialog
          scope="organization"
          label={editing.label}
          initial={editing}
          reservedLabels={records
            .filter((record) => record.type !== editing.type)
            .map((record) => record.label)}
          onClose={() => setEditing(null)}
          onSave={(updated) => {
            onChange(
              records.some((record) => record.type === updated.type)
                ? records.map((record) =>
                    record.type === updated.type ? updated : record,
                  )
                : [...records, updated],
            );
            setEditing(null);
          }}
        />
      )}
    </section>
  );
}
