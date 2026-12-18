"use client";
import { useState } from "react";
import { Pencil } from "lucide-react";
import { Panel, outline } from "@/components/ui/ReportEditorUI";
import type { EmployeeNumberingType } from "@/features/document-numbering/document-numbering.types";
import {
  defaultConvention,
  numberingTypes,
  previewNumber,
  useNumberingPreview,
} from "@/features/document-numbering/hooks/useNumberingPreview";
import { NumberingDialog } from "./NumberingDialog";
export function EmployeeNumbering({ initials }: { initials: string }) {
  const { get, save } = useNumberingPreview(initials);
  const [editType, setEditType] = useState<EmployeeNumberingType | null>(null);
  const [changed, setChanged] = useState(false);
  const selected = numberingTypes.find((item) => item.key === editType);
  return (
    <Panel
      title="My document numbering"
      subtitle="Formats applied to the reports, purchase orders, and expenses you create."
    >
      <div className="space-y-3 p-4">
        <p className="text-xs text-muted-foreground">
          Use <code>{"{initials}"}</code> in a template to stamp your initials
          {initials ? ` (${initials})` : ""}. Existing documents keep their
          numbers.
        </p>
        <div className="divide-y divide-border rounded-lg border border-border">
          {numberingTypes.map(({ key, label }) => {
            const value = get(key);
            const effective = value.useCompany
              ? defaultConvention(key, initials)
              : value.convention;
            return (
              <div
                key={key}
                className="flex items-center justify-between gap-3 px-3 py-3"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-sm font-medium">{label}</p>
                    <span
                      className={`rounded px-1.5 py-0.5 text-[10px] uppercase tracking-wide ${value.useCompany ? "bg-muted text-muted-foreground" : "bg-primary/10 text-primary"}`}
                    >
                      {value.useCompany ? "Company" : "Mine"}
                    </span>
                  </div>
                  <p className="break-all font-mono text-xs text-muted-foreground">
                    {previewNumber(effective)}
                  </p>
                  <p className="break-all font-mono text-xs text-muted-foreground/80">
                    {effective.template}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {value.useCompany
                      ? "Using the company default"
                      : "Your personal convention"}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={`Edit ${label} numbering`}
                  className={outline + " shrink-0 text-xs"}
                  onClick={() => setEditType(key)}
                >
                  <Pencil className="size-4" />
                  Edit
                </button>
              </div>
            );
          })}
        </div>
        <p role="status" className="text-xs text-muted-foreground">
          {changed
            ? "Preview updated for this document type. Changes have not been saved to your account."
            : "Numbering previews use example defaults until company numbering is connected."}
        </p>
      </div>
      {selected && (
        <NumberingDialog
          key={selected.key}
          type={selected.key}
          label={selected.label}
          initials={initials}
          initial={get(selected.key)}
          onClose={() => setEditType(null)}
          onSave={(value) => {
            save(selected.key, value);
            setChanged(true);
            setEditType(null);
          }}
        />
      )}
    </Panel>
  );
}
