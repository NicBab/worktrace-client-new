"use client";
import { useState } from "react";
import { ArrowLeft, Building2, Info, Save, UserRound } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { FormDialog } from "@/components/ui/FormDialog";
import { Switch } from "@/components/ui/Switch";
import { compactField } from "@/components/ui/WorkspaceTable";
import type {
  EmployeeNumberingType,
  NumberingConvention,
  NumberingPreview,
  OrganizationNumberingRecord,
} from "@/features/document-numbering/document-numbering.types";
import {
  defaultConvention,
  numberingTokens,
  previewNumber,
} from "@/features/document-numbering/hooks/useNumberingPreview";

import {
  isCustomDocument,
  isUniqueDocumentName,
} from "../organization-numbering";

type NumberingDialogProps = {
  label: string;
  onClose: () => void;
} & (
  | {
      scope?: "member";
      type: EmployeeNumberingType;
      initials: string;
      initial: NumberingPreview;
      onSave: (value: NumberingPreview) => void;
    }
  | {
      scope: "organization";
      initial: OrganizationNumberingRecord;
      reservedLabels?: readonly string[];
      onSave: (value: OrganizationNumberingRecord) => void;
    }
);

export function NumberingDialog(props: NumberingDialogProps) {
  const { label, onClose, initial } = props;
  const organization = props.scope === "organization";
  const customDocument = organization && isCustomDocument(props.initial);
  const [documentName, setDocumentName] = useState(label);
  const validName =
    !customDocument ||
    isUniqueDocumentName(documentName, props.reservedLabels ?? []);
  const [useCompany, setUseCompany] = useState(
    !organization && props.initial.useCompany,
  );
  const [allowEmployeeOverride, setAllowEmployeeOverride] = useState(
    organization && props.initial.allowEmployeeOverride,
  );
  const [form, setForm] = useState(initial.convention);
  function update<K extends keyof NumberingConvention>(
    key: K,
    value: NumberingConvention[K],
  ) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }
  const effective =
    !organization && useCompany
      ? defaultConvention(props.type, props.initials)
      : form;
  const valid =
    validName &&
    form.template.trim().length > 0 &&
    Number.isInteger(form.startAt) &&
    form.startAt >= 1 &&
    Number.isInteger(form.next) &&
    form.next >= form.startAt &&
    Number.isInteger(form.digits) &&
    form.digits >= 1 &&
    form.digits <= 12;
  const inputClass = compactField + " w-full min-w-0";
  return (
    <FormDialog
      title={
        customDocument ? "Custom document numbering" : label + " numbering"
      }
      icon={
        customDocument ? (
          <button
            type="button"
            aria-label="Back to document numbering"
            onClick={onClose}
            className="wt-focus-ring rounded-md"
          >
            <ArrowLeft className="size-4" />
          </button>
        ) : undefined
      }
      description={
        organization
          ? "Company-wide convention applied to every new record."
          : "Your personal convention for documents you create."
      }
      onClose={onClose}
      className="max-w-lg"
    >
      <form
        className="mt-4 space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          if (props.scope === "organization") {
            if (valid)
              props.onSave({
                ...props.initial,
                label: customDocument
                  ? documentName.trim()
                  : props.initial.label,
                convention: form,
                allowEmployeeOverride,
                isCustom: true,
              });
          } else if (useCompany || valid)
            props.onSave({ useCompany, convention: form });
        }}
      >
        {!organization && (
          <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card px-3 py-2.5 text-xs font-medium">
            <span>Use the company convention</span>
            <Switch
              aria-label="Use the company convention"
              checked={useCompany}
              onCheckedChange={setUseCompany}
            />
          </div>
        )}
        <div className="space-y-1 rounded-lg border border-primary/30 bg-primary/5 p-3">
          <p className="flex items-center gap-1.5 text-xs uppercase tracking-wide text-muted-foreground">
            {organization ? (
              <Building2 className="size-3.5" />
            ) : (
              <UserRound className="size-3.5" />
            )}
            {organization
              ? "Next number"
              : useCompany
                ? "Company number preview"
                : "Your next number"}
          </p>
          <p
            className="break-all font-mono text-lg text-primary"
            aria-live="polite"
          >
            {previewNumber(effective)}
          </p>
          <p className="break-all font-mono text-xs text-muted-foreground">
            {effective.template}
          </p>
        </div>
        {!useCompany && (
          <>
            {customDocument && (
              <label className="block space-y-1.5 text-xs">
                <span>Document name</span>
                <input
                  className={inputClass}
                  required
                  maxLength={80}
                  placeholder="Service Ticket"
                  value={documentName}
                  onChange={(event) => setDocumentName(event.target.value)}
                />
                {documentName.trim() && !validName && (
                  <span className="block text-xs text-destructive">
                    Use a unique document name.
                  </span>
                )}
              </label>
            )}
            <div className="space-y-2">
              <label className="block space-y-1.5 text-xs">
                <span>Format template</span>
                <input
                  className={inputClass + " font-mono"}
                  required
                  maxLength={100}
                  value={form.template}
                  onChange={(event) => update("template", event.target.value)}
                />
              </label>
              <div className="flex flex-wrap gap-1">
                {numberingTokens.map((token) => (
                  <button
                    key={token}
                    type="button"
                    onClick={() =>
                      update("template", (form.template + token).slice(0, 100))
                    }
                    className="rounded border border-border bg-card px-1.5 py-0.5 font-mono text-xs text-muted-foreground hover:text-foreground"
                  >
                    {token}
                  </button>
                ))}
              </div>
              <div className="flex items-start gap-1.5 text-xs text-muted-foreground">
                <Info className="mt-0.5 size-3.5 shrink-0" />
                <p>
                  Dashes, slashes, and literal letters stay as typed. The
                  sequence is appended automatically if <code>{"{seq}"}</code>{" "}
                  is missing.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {(
                [
                  { key: "prefix", label: "Prefix" },
                  { key: "typeCode", label: "Type code" },
                  {
                    key: "initials",
                    label: organization ? "Initials" : "Your initials",
                  },
                  { key: "suffix", label: "Suffix" },
                ] as const
              ).map(({ key, label }) => (
                <label
                  key={key}
                  className="block min-w-0 space-y-1.5 text-xs text-muted-foreground"
                >
                  <span>{label}</span>
                  <input
                    value={form[key]}
                    onChange={(event) => update(key, event.target.value)}
                    maxLength={20}
                    placeholder={
                      key === "typeCode"
                        ? "JSA"
                        : organization && key === "initials"
                          ? "EM"
                          : undefined
                    }
                    className={inputClass + " text-foreground"}
                  />
                </label>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(
                [
                  { key: "startAt", label: "Start at" },
                  { key: "next", label: "Next" },
                  { key: "digits", label: "Digits" },
                ] as const
              ).map(({ key, label }) => (
                <label
                  key={key}
                  className="block min-w-0 space-y-1.5 text-xs text-muted-foreground"
                >
                  <span>{label}</span>
                  <input
                    type="number"
                    required
                    min={key === "next" ? form.startAt : 1}
                    max={key === "digits" ? 12 : 999999999}
                    step="1"
                    value={form[key] || ""}
                    onChange={(event) =>
                      update(key, Number(event.target.value))
                    }
                    className={inputClass + " text-foreground"}
                    style={{ width: "100%", minWidth: 0 }}
                  />
                </label>
              ))}
            </div>
            <div className="space-y-2">
              {(
                [
                  {
                    key: "autoSequence",
                    label: "Auto-sequence",
                    description: "Increment on every new record",
                  },
                  {
                    key: "annualReset",
                    label: "Annual reset",
                    description: "Restart at the starting number each year",
                  },
                ] as const
              ).map(({ key, label, description }) => (
                <div
                  key={key}
                  className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-medium">{label}</p>
                    <p className="text-xs text-muted-foreground">
                      {description}
                    </p>
                  </div>
                  <Switch
                    aria-label={label}
                    checked={form[key]}
                    onCheckedChange={(value) => update(key, value)}
                  />
                </div>
              ))}
              {organization && (
                <div className="flex items-center justify-between gap-3 rounded-lg border border-border px-3 py-2.5">
                  <div className="min-w-0">
                    <p className="text-xs font-medium">
                      Allow employee overrides
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Field staff can run their own convention for this document
                    </p>
                  </div>
                  <Switch
                    aria-label="Allow employee overrides"
                    checked={allowEmployeeOverride}
                    onCheckedChange={setAllowEmployeeOverride}
                  />
                </div>
              )}
            </div>
          </>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="text-xs text-muted-foreground">
            Existing records keep their numbers.
          </p>
          <Button
            type="submit"
            className="gap-2 text-xs"
            disabled={!useCompany && !valid}
          >
            <Save className="size-4" />
            Save
          </Button>
        </div>
      </form>
    </FormDialog>
  );
}
