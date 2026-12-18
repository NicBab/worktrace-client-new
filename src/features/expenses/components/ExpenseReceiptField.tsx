"use client";

import { useRef, type ChangeEvent } from "react";
import { Camera, Paperclip, Upload, X } from "lucide-react";
import { outline } from "@/components/ui/ReportEditorUI";

export function ExpenseReceiptField({
  file,
  onChange,
}: {
  file: File | null;
  onChange: (file: File | null) => void;
}) {
  const camera = useRef<HTMLInputElement>(null);
  const upload = useRef<HTMLInputElement>(null);

  function selectFile(event: ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0];
    if (picked) onChange(picked);
    event.target.value = "";
  }
  return (
    <div className="space-y-2" role="group" aria-label="Receipt required">
      <p className="text-sm font-medium">
        Receipt <span className="text-destructive">*</span>
      </p>
      <input
        ref={camera}
        aria-label="Take receipt photo"
        type="file"
        accept="image/*"
        capture="environment"
        className="hidden"
        onChange={selectFile}
      />
      <input
        ref={upload}
        aria-label="Upload receipt file"
        type="file"
        accept="image/*,application/pdf"
        className="hidden"
        onChange={selectFile}
      />
      {file ? (
        <div className="flex min-w-0 items-center gap-3 rounded-lg border border-border bg-card p-3">
          <div className="grid size-12 shrink-0 place-items-center rounded-md bg-muted">
            <Paperclip
              className="size-4 text-muted-foreground"
              aria-hidden="true"
            />
          </div>
          <span className="min-w-0 flex-1 truncate text-sm">{file.name}</span>
          <button
            type="button"
            onClick={() => onChange(null)}
            aria-label="Remove receipt"
            className="rounded-md p-2 text-muted-foreground hover:text-foreground wt-focus-ring"
          >
            <X className="size-4" />
          </button>
        </div>
      ) : (
        <div
          className="grid grid-cols-2 gap-2"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2,minmax(0,1fr))",
            gap: 8,
          }}
        >
          <button
            type="button"
            onClick={() => camera.current?.click()}
            className={`${outline} h-12 min-w-0 px-2 wt-focus-ring`}
          >
            <Camera className="size-4 shrink-0" aria-hidden="true" />
            Take Photo
          </button>
          <button
            type="button"
            onClick={() => upload.current?.click()}
            className={`${outline} h-12 min-w-0 px-2 wt-focus-ring`}
          >
            <Upload className="size-4 shrink-0" aria-hidden="true" />
            Upload File
          </button>
        </div>
      )}
    </div>
  );
}
