"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { compactField } from "@/components/ui/WorkspaceTable";

const categories = [
  { value: "certification", label: "Certification" },
  { value: "license", label: "License" },
  { value: "training", label: "Training" },
  { value: "safety", label: "Safety" },
  { value: "resume", label: "Resume" },
  { value: "engineering", label: "Engineering" },
  { value: "other", label: "Other" },
];

export function EmployeeDocumentDialog({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [fileName, setFileName] = useState("");
  const [uploadUnavailable, setUploadUnavailable] = useState(false);

  useEffect(() => {
    const node = dialog.current;
    node?.showModal();
    return () => node?.close();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby={`${id}-heading`}
      aria-describedby={`${id}-description`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-xl border border-border bg-background p-6 text-foreground backdrop:bg-black/80"
    >
      <div className="relative space-y-1 pr-5">
        <h2
          id={`${id}-heading`}
          className="flex items-center gap-2 text-lg leading-none font-semibold tracking-tight"
        >
          <Upload className="size-4 shrink-0" aria-hidden="true" />
          Add document
        </h2>
        <p id={`${id}-description`} className="text-sm text-muted-foreground">
          Upload a certification, license, or other file to your portal.
        </p>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute -top-2 -right-2 grid size-7 place-items-center rounded-md text-muted-foreground hover:text-foreground wt-focus-ring"
        >
          <X className="size-4" aria-hidden="true" />
        </button>
      </div>

      <form
        className="mt-6 flex flex-col gap-6"
        onSubmit={(event) => {
          event.preventDefault();
          setUploadUnavailable(true);
        }}
      >
        <div className="space-y-1.5">
          <label htmlFor={`${id}-title`} className="block text-xs font-medium">
            Document title
          </label>
          <input
            id={`${id}-title`}
            name="title"
            type="text"
            placeholder="OSHA 30 card"
            className={`${compactField} w-full placeholder:text-muted-foreground`}
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor={`${id}-category`}
            className="block text-xs font-medium"
          >
            Category
          </label>
          <div className="relative">
            <select
              id={`${id}-category`}
              name="category"
              defaultValue="certification"
              className={`${compactField} w-full appearance-none pr-9`}
            >
              {categories.map(({ value, label }) => (
                <option key={value} value={value}>
                  {label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${id}-file`} className="block text-xs font-medium">
            File *
          </label>
          <div className="relative flex h-9 min-w-0 items-center gap-2 overflow-hidden rounded-md border border-input bg-background px-3 text-sm focus-within:ring-1 focus-within:ring-ring">
            <span className="shrink-0 font-medium" aria-hidden="true">
              Browse...
            </span>
            <span className="min-w-0 truncate" aria-hidden="true">
              {fileName || "No file selected."}
            </span>
            <input
              id={`${id}-file`}
              name="file"
              type="file"
              required
              aria-describedby={`${id}-file-help`}
              accept=".pdf,image/*,.csv,.xls,.xlsx,.ods"
              onChange={(event) => {
                setFileName(event.target.files?.[0]?.name ?? "");
                setUploadUnavailable(false);
              }}
              className="absolute inset-0 size-full cursor-pointer opacity-0"
            />
          </div>
          <p id={`${id}-file-help`} className="text-xs text-muted-foreground">
            PDF, image, or spreadsheet (stored privately).
          </p>
        </div>

        <div className="space-y-1.5">
          <label htmlFor={`${id}-notes`} className="block text-xs font-medium">
            Notes
          </label>
          <textarea
            id={`${id}-notes`}
            name="notes"
            rows={2}
            className="block min-h-[68px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm wt-focus-ring"
          />
        </div>

        {uploadUnavailable && (
          <p role="status" className="text-xs text-muted-foreground">
            Document upload is not connected yet. No file was uploaded.
          </p>
        )}

        <footer className="-mt-1 flex flex-wrap items-center justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-border px-4 text-sm font-medium hover:bg-accent wt-focus-ring"
          >
            Cancel
          </button>
          <Button type="submit" className="h-9 px-4 text-sm">
            Add document
          </Button>
        </footer>
      </form>
    </dialog>
  );
}
