import { useState, type ReactNode } from "react";
import { Download, SlidersHorizontal, Wrench } from "lucide-react";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { DataTable, type TableColumn } from "@/components/ui/WorkspaceTable";
import { downloadCsv } from "@/lib/download-csv";
import { maintenanceTaskLabel } from "../maintenance.utils";

type TableEntry = {
  id: string;
  assetName: string;
  assetNumber: string;
  taskName: string;
  taskType?: string;
};

export type MaintenanceColumn<T> = TableColumn<T> & {
  exportValue: (row: T) => string | number;
};

export function maintenanceBaseColumns<T extends TableEntry>(): MaintenanceColumn<T>[] {
  return [
    {
      key: "assetName",
      header: "Asset",
      render: (row) => (
        <div>
          <p className="font-medium">{row.assetName}</p>
          <p className="font-mono text-xs text-muted-foreground">
            {row.assetNumber}
          </p>
        </div>
      ),
      exportValue: (row) => `${row.assetName} (${row.assetNumber})`,
    },
    {
      key: "taskName",
      header: "Task",
      render: (row) => <span className="font-medium">{row.taskName}</span>,
      exportValue: (row) => row.taskName,
    },
    {
      key: "taskType",
      header: "Type",
      render: (row) => maintenanceTaskLabel(row.taskType),
      exportValue: (row) => maintenanceTaskLabel(row.taskType),
    },
  ];
}

export function MaintenanceTable<T extends TableEntry>({
  title,
  rows,
  columns,
  filename,
  controls,
  emptyLabel,
  emptyDetail,
  onOpen,
}: {
  title: string;
  rows?: readonly T[];
  columns: MaintenanceColumn<T>[];
  filename: string;
  controls?: ReactNode;
  emptyLabel: string;
  emptyDetail?: string;
  onOpen: (row: T) => void;
}) {
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const visibleColumns = columns.filter(
    (column) => !hiddenColumns.includes(column.key),
  );

  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <h2 className="text-sm font-medium">{title}</h2>
        {controls}
      </header>
      <div className="flex flex-wrap justify-end gap-2 px-4 py-2">
        <details className="relative">
          <summary className="flex cursor-pointer list-none items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium hover:bg-accent wt-focus-ring">
            <SlidersHorizontal className="size-4" />
            Columns
          </summary>
          <div className="absolute right-0 top-full z-20 mt-1 min-w-40 space-y-1 rounded-lg border border-border bg-popover p-3 shadow-lg">
            {columns.map(({ key, header }) => (
              <label key={key} className="flex items-center gap-2 py-1 text-xs">
                <input
                  type="checkbox"
                  checked={!hiddenColumns.includes(key)}
                  disabled={key === "assetName"}
                  onChange={(event) => {
                    const checked = event.target.checked;
                    setHiddenColumns((previous) =>
                      checked
                        ? previous.filter((column) => column !== key)
                        : [...previous, key],
                    );
                  }}
                  className="accent-primary"
                />
                {header}
              </label>
            ))}
          </div>
        </details>
        <button
          type="button"
          disabled={!rows?.length}
          className={`${recordOutline} border-transparent px-3 py-2 text-xs`}
          onClick={() =>
            downloadCsv(filename, [
              visibleColumns.map((column) => column.header),
              ...(rows ?? []).map((row) =>
                visibleColumns.map((column) => column.exportValue(row)),
              ),
            ])
          }
        >
          <Download className="size-4" />
          Export
        </button>
      </div>
      <DataTable
        columns={visibleColumns}
        data={[...(rows ?? [])]}
        onRowClick={rows ? onOpen : undefined}
        empty={
          <RecordEmpty
            icon={<Wrench className="size-5" />}
            message={rows ? emptyLabel : "Maintenance data is not connected yet"}
            detail={rows ? emptyDetail : undefined}
          />
        }
      />
    </section>
  );
}
