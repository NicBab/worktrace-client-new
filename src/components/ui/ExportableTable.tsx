"use client";

import { useState, type ReactNode } from "react";
import { Download, SlidersHorizontal } from "lucide-react";
import { recordOutline } from "@/components/ui/RecordPanel";
import { DataTable, type TableColumn } from "@/components/ui/WorkspaceTable";
import { downloadCsv } from "@/lib/download-csv";

export type ExportableColumn<T> = TableColumn<T> & {
  hideable?: boolean;
  exportValue?: (row: T) => string | number;
};

export function ExportableTable<T extends { id: string }>({
  title,
  columns,
  rows,
  filename,
  empty,
  controls,
  description,
  beforeTable,
  onOpen,
}: {
  title?: string;
  columns: readonly ExportableColumn<T>[];
  rows: readonly T[];
  filename: string;
  empty: ReactNode;
  controls?: ReactNode;
  description?: string;
  beforeTable?: ReactNode;
  onOpen?: (row: T) => void;
}) {
  const [hidden, setHidden] = useState<string[]>([]);
  const visible = columns.filter((column) => !hidden.includes(column.key));
  const exportable = visible.filter(
    (column) => column.exportValue !== undefined,
  );
  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        {(title || description) && (
          <div className="space-y-1">
            {title && <h2 className="text-sm font-medium">{title}</h2>}
            {description && (
              <p className="text-xs text-muted-foreground">{description}</p>
            )}
          </div>
        )}
        {controls}
      </header>
      {beforeTable && <div className="px-4 pt-4">{beforeTable}</div>}
      <div className="flex flex-wrap justify-end gap-2 px-4 py-2">
        <details className="relative">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium hover:bg-accent wt-focus-ring">
            <SlidersHorizontal className="size-4" /> Columns
          </summary>
          <div className="absolute right-0 top-full z-20 mt-1 min-w-40 space-y-1 rounded-lg border border-border bg-popover p-3 shadow-lg">
            {columns.map((column, index) => (
              <label
                key={column.key}
                className="flex items-center gap-2 py-1 text-xs"
              >
                <input
                  type="checkbox"
                  className="accent-primary"
                  checked={!hidden.includes(column.key)}
                  disabled={index === 0 || column.hideable === false}
                  onChange={(event) =>
                    setHidden((previous) =>
                      event.target.checked
                        ? previous.filter((key) => key !== column.key)
                        : [...previous, column.key],
                    )
                  }
                />
                {column.header}
              </label>
            ))}
          </div>
        </details>
        <button
          type="button"
          disabled={!rows.length || !exportable.length}
          className={`${recordOutline} border-transparent px-3 py-2 text-xs`}
          onClick={() =>
            downloadCsv(filename, [
              exportable.map((column) => column.header),
              ...rows.map((row) =>
                exportable.map((column) => column.exportValue?.(row) ?? ""),
              ),
            ])
          }
        >
          <Download className="size-4" /> Export
        </button>
      </div>
      <DataTable
        columns={visible}
        data={[...rows]}
        empty={empty}
        onRowClick={onOpen}
      />
    </section>
  );
}
