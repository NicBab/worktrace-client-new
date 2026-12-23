"use client";
import { useState } from "react";
import { workFields, type DlrDetail } from "../dlr.types";
import { DlrSection } from "./DlrSection";

function Note({
  label,
  value,
  onChange,
  editable,
  wide,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  editable: boolean;
  wide?: boolean;
}) {
  const [editing, setEditing] = useState(false);
  return (
    <div className={wide ? "sm:col-span-2 min-w-0" : "min-w-0"}>
      <p className="text-xs text-muted-foreground">{label}</p>
      <div className="mt-1 flex items-start justify-between gap-2">
        {editing && editable ? (
          <textarea
            aria-label={label}
            autoFocus
            rows={3}
            className="min-w-0 flex-1 rounded-md border border-border bg-background p-2 text-sm"
            value={value}
            onChange={(e) => onChange(e.target.value)}
          />
        ) : (
          <p className="whitespace-pre-wrap break-words text-sm">
            {value || "—"}
          </p>
        )}
        {editable && (
          <button
            type="button"
            aria-label={editing ? "Done " + label : "Edit " + label}
            onClick={() => setEditing(!editing)}
            className="shrink-0 text-xs text-primary wt-focus-ring"
          >
            {editing ? "Done" : "Edit"}
          </button>
        )}
      </div>
    </div>
  );
}
export function DlrNotes({
  detail,
  editable,
  onChange,
}: {
  detail: DlrDetail;
  editable: boolean;
  onChange: (detail: DlrDetail) => void;
}) {
  return (
    <>
      <DlrSection title="Description">
        <Note
          label="Report Description"
          value={detail.description}
          editable={editable}
          onChange={(description) => onChange({ ...detail, description })}
        />
      </DlrSection>
      <DlrSection title="Work Performed">
        <div className="grid gap-4 sm:grid-cols-2">
          {workFields.map((label, index) => (
            <Note
              key={label}
              label={label}
              wide={index < 2}
              value={detail.work[label] ?? ""}
              editable={editable}
              onChange={(value) =>
                onChange({
                  ...detail,
                  work: { ...detail.work, [label]: value },
                })
              }
            />
          ))}
        </div>
      </DlrSection>
    </>
  );
}
