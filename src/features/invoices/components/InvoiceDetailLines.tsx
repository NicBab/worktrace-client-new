import { useState } from "react";
import { Plus, Receipt, Trash2 } from "lucide-react";
import {
  ExportableTable,
  type ExportableColumn,
} from "@/components/ui/ExportableTable";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { formatCurrency } from "@/lib/format-currency";
import type { InvoiceDetailRecord, InvoiceLine } from "../invoices.types";
import { canEditInvoice, invoiceLineSourceLabels } from "../invoices.utils";
import { InvoiceLineForm } from "./InvoiceLineForm";
import { InvoiceTotals } from "./InvoiceTotals";

const columns: ExportableColumn<InvoiceLine>[] = [
  {
    key: "type",
    header: "Type",
    render: (line) => invoiceLineSourceLabels[line.sourceType],
    exportValue: (line) => invoiceLineSourceLabels[line.sourceType],
  },
  {
    key: "description",
    header: "Description",
    render: (line) => line.description,
    exportValue: (line) => line.description,
  },
  {
    key: "quantity",
    header: "Qty",
    className: "text-right",
    render: (line) => line.quantity,
    exportValue: (line) => line.quantity,
  },
  {
    key: "unitPrice",
    header: "Unit Price",
    className: "text-right whitespace-nowrap",
    render: (line) => formatCurrency(line.unitPrice),
    exportValue: (line) => line.unitPrice,
  },
  {
    key: "amount",
    header: "Amount",
    className: "text-right whitespace-nowrap",
    render: (line) => formatCurrency(line.amount),
    exportValue: (line) => line.amount,
  },
];

export function InvoiceDetailLines({
  record,
  preview,
  onNotice,
}: {
  record: InvoiceDetailRecord;
  preview: boolean;
  onNotice: (notice: string) => void;
}) {
  const [showForm, setShowForm] = useState(false);
  const editable = preview && canEditInvoice(record);
  const lineColumns: ExportableColumn<InvoiceLine>[] = editable
    ? [
        ...columns,
        {
          key: "actions",
          header: "Actions",
          render: (line) => (
            <button
              type="button"
              aria-label={`Remove ${line.description}`}
              className="rounded-md p-1 text-muted-foreground hover:text-destructive wt-focus-ring"
              onClick={() =>
                onNotice("Development preview — no invoice line was removed.")
              }
            >
              <Trash2 className="size-4" />
            </button>
          ),
        },
      ]
    : columns;
  return (
    <div className="space-y-4">
      {editable && showForm && (
        <InvoiceLineForm
          onCancel={() => setShowForm(false)}
          onPreview={() => {
            onNotice("Development preview — no invoice line was added.");
            setShowForm(false);
          }}
        />
      )}
      <ExportableTable
        title="Line Items"
        rows={record.lines ?? []}
        columns={lineColumns}
        filename={`${record.number}-lines.csv`}
        empty={
          <RecordEmpty
            icon={<Receipt className="size-5" />}
            message={
              record.lines ? "No lines yet" : "Invoice lines are not available"
            }
          />
        }
      />
      {editable && !showForm && (
        <button
          type="button"
          className={recordOutline}
          onClick={() => setShowForm(true)}
        >
          <Plus className="size-4" /> Add Line
        </button>
      )}
      <InvoiceTotals record={record} />
    </div>
  );
}
