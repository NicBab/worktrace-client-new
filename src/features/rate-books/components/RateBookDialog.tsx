"use client";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { SettingsField } from "@/components/ui/SettingsField";
import { compactField } from "@/components/ui/WorkspaceTable";
import {
  assignments,
  statuses,
  type Assignment,
  type AssignmentTarget,
  type BookStatus,
  type RateBook,
} from "../rate-books.types";
import { invalidWindow } from "../rate-books.utils";
import { EffectiveFields } from "./RateFormFields";

export function RateBookDialog({
  book,
  editing,
  targets,
  onClose,
  onSave,
}: {
  book: RateBook;
  editing: boolean;
  targets: AssignmentTarget[];
  onClose: () => void;
  onSave: (book: RateBook) => void;
}) {
  const [draft, setDraft] = useState(book);
  const [error, setError] = useState("");
  const update = <K extends keyof RateBook>(key: K, value: RateBook[K]) =>
    setDraft((previous) => ({ ...previous, [key]: value }));
  return (
    <FormDialog
      title={editing ? "Edit rate book" : "New rate book"}
      description="Assign pricing to a company, customer, project, work order, or location."
      onClose={onClose}
      className="max-w-xl"
    >
      <form
        className="mt-5 space-y-5"
        onSubmit={(event) => {
          event.preventDefault();
          if (!draft.name.trim()) return setError("Enter a rate book name.");
          if (
            draft.assignment !== "Company default" &&
            !targets.some(
              (target) =>
                target.id === draft.targetId &&
                target.type === draft.assignment,
            )
          )
            return setError("Select an assignment.");
          if (invalidWindow(draft.effectiveFrom, draft.effectiveTo))
            return setError("Effective to must not precede effective from.");
          onSave({
            ...draft,
            name: draft.name.trim(),
            description: draft.description.trim(),
            active: draft.status !== "Retired" && draft.active,
          });
        }}
      >
        <SettingsField label="Name *">
          <input
            required
            className={`${compactField} w-full`}
            placeholder="Bayou Industrial Controls — 2026"
            value={draft.name}
            onChange={(e) => update("name", e.target.value)}
          />
        </SettingsField>
        <SettingsField label="Description">
          <textarea
            rows={3}
            className="w-full rounded-lg border border-input bg-background p-3 text-sm wt-focus-ring"
            value={draft.description}
            onChange={(e) => update("description", e.target.value)}
          />
        </SettingsField>
        <div className="grid gap-3 sm:grid-cols-2">
          <SettingsField label="Assign to">
            <SelectField
              aria-label="Assign to"
              value={draft.assignment}
              onChange={(e) =>
                setDraft((p) => ({
                  ...p,
                  assignment: e.target.value as Assignment,
                  targetId: "",
                  targetName:
                    e.target.value === "Company default" ? "All customers" : "",
                  customerName:
                    e.target.value === "Company default" ? "All customers" : "",
                }))
              }
            >
              {assignments.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </SelectField>
          </SettingsField>
          <SettingsField label="Status">
            <SelectField
              aria-label="Status"
              value={draft.status}
              onChange={(e) => update("status", e.target.value as BookStatus)}
            >
              {statuses
                .filter(
                  (s) =>
                    book.status === "Draft" ||
                    (book.status === "Active" && s !== "Draft") ||
                    (book.status === "Retired" && s === "Retired"),
                )
                .map((s) => (
                  <option key={s}>{s}</option>
                ))}
            </SelectField>
          </SettingsField>
        </div>
        {draft.assignment !== "Company default" && (
          <SettingsField label={`${draft.assignment} *`}>
            <SelectField
              required
              aria-label={`${draft.assignment} *`}
              value={draft.targetId}
              onChange={(e) => {
                const target = targets.find((t) => t.id === e.target.value);
                setDraft((p) => ({
                  ...p,
                  targetId: target?.id ?? "",
                  targetName: target?.name ?? "",
                  customerName: target?.customer ?? "",
                }));
              }}
            >
              <option value="">Select {draft.assignment.toLowerCase()}</option>
              {targets
                .filter((t) => t.type === draft.assignment)
                .map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                    {t.name !== t.customer ? ` · ${t.customer}` : ""}
                  </option>
                ))}
            </SelectField>
          </SettingsField>
        )}
        <EffectiveFields
          value={draft}
          onChange={(next) => setDraft((p) => ({ ...p, ...next }))}
          activeLabel="Active for new billable work"
          disabled={draft.status === "Retired"}
        />
        {error && (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        )}
        <div className="flex justify-end gap-2">
          <button type="button" className={recordOutline} onClick={onClose}>
            Cancel
          </button>
          <Button type="submit" className="text-sm">
            {editing ? "Save changes" : "Create rate book"}
          </Button>
        </div>
      </form>
    </FormDialog>
  );
}
