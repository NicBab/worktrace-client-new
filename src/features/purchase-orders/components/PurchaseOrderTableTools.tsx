"use client";

import { Download, SlidersHorizontal } from "lucide-react";
import { recordOutline } from "@/components/ui/RecordPanel";
import type { TableColumn } from "@/components/ui/WorkspaceTable";
import { downloadCsv } from "@/lib/download-csv";

export type PurchaseOrderColumn<T> = TableColumn<T> & {
  exportValue?: (row: T) => string | number;
};

export function PurchaseOrderTableTools<T>({ columns, hiddenColumns, onToggle, rows, filename, requiredKey }: {
  columns: readonly PurchaseOrderColumn<T>[];
  hiddenColumns: readonly string[];
  onToggle: (key: string, checked: boolean) => void;
  rows: readonly T[];
  filename: string;
  requiredKey: string;
}) {
  const exported = columns.filter((column) => !hiddenColumns.includes(column.key) && column.exportValue);
  return (
    <div className="flex flex-wrap justify-end gap-2 px-4 py-2">
      <details className="relative">
        <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium hover:bg-accent wt-focus-ring">
          <SlidersHorizontal className="size-4" /> Columns
        </summary>
        <div className="absolute right-0 top-full z-20 mt-1 min-w-40 space-y-1 rounded-lg border border-border bg-popover p-3 shadow-lg">
          {columns.map(({ key, header }) => (
            <label key={key} className="flex items-center gap-2 py-1 text-xs">
              <input
                type="checkbox"
                checked={!hiddenColumns.includes(key)}
                disabled={key === requiredKey}
                onChange={(event) => onToggle(key, event.target.checked)}
                className="accent-primary"
              />
              {header}
            </label>
          ))}
        </div>
      </details>
      <button
        type="button"
        disabled={!rows.length || !exported.length}
        className={`${recordOutline} border-transparent px-3 py-2 text-xs`}
        onClick={() => downloadCsv(filename, [exported.map((column) => column.header), ...rows.map((row) => exported.map((column) => column.exportValue?.(row) ?? ""))])}
      >
        <Download className="size-4" /> Export
      </button>
    </div>
  );
}
