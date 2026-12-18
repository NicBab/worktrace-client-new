"use client";

import {
  useId,
  type InputHTMLAttributes,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from "react";
import { Button } from "@/components/ui/Button";
import { recordOutline } from "@/components/ui/RecordPanel";
import { SelectField } from "@/components/ui/SelectField";
import { compactField } from "@/components/ui/WorkspaceTable";

export type AssetFormFeedback = {
  message: string;
  error: boolean;
};

export function AssetInput({
  label,
  ...props
}: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="block text-sm font-medium">{label}</span>
      <input
        {...props}
        className={`${compactField} w-full min-w-0 placeholder:text-muted-foreground`}
      />
    </label>
  );
}

export function AssetSelect({
  label,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement> & { label: string }) {
  const id = useId();
  return (
    <div className="min-w-0 space-y-2">
      <label htmlFor={id} className="block text-sm font-medium">
        {label}
      </label>
      <SelectField {...props} id={id}>
        {children}
      </SelectField>
    </div>
  );
}

export function AssetTextarea({
  label,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement> & { label: string }) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="block text-sm font-medium">{label}</span>
      <textarea
        rows={2}
        {...props}
        className="min-h-16 w-full min-w-0 resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm wt-focus-ring"
      />
    </label>
  );
}

export function AssetFormActions({
  status,
  submitLabel,
  onClose,
}: {
  status: AssetFormFeedback | null;
  submitLabel: string;
  onClose: () => void;
}) {
  return (
    <>
      {status && (
        <p
          role={status.error ? "alert" : "status"}
          className={`text-xs ${status.error ? "text-destructive" : "text-muted-foreground"}`}
        >
          {status.message}
        </p>
      )}
      <footer className="flex flex-wrap justify-end gap-2">
        <button
          type="button"
          className={`${recordOutline} px-4`}
          onClick={onClose}
        >
          Cancel
        </button>
        <Button type="submit" className="text-sm">
          {submitLabel}
        </Button>
      </footer>
    </>
  );
}
