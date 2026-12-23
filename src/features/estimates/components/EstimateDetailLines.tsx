import { Plus } from "lucide-react";
import { compactField } from "@/components/ui/WorkspaceTable";
import { recordOutline, RecordEmpty } from "@/components/ui/RecordPanel";
import type { EstimateDetailRecord, EstimateLine } from "../estimates.types";
import {
  estimateLineLabels,
  estimateLineMargin,
  formatEstimateMoney,
  roundEstimateMoney,
} from "../estimates.utils";
import { EstimateTable, type EstimateColumn } from "./EstimateTable";

const columns: EstimateColumn<EstimateLine>[] = [
  {
    key: "type",
    header: "Type",
    render: (line) => estimateLineLabels[line.type],
    exportValue: (line) => estimateLineLabels[line.type],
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
    key: "unit",
    header: "Unit",
    render: (line) => line.unit,
    exportValue: (line) => line.unit,
  },
  {
    key: "cost",
    header: "Cost",
    className: "whitespace-nowrap text-right",
    render: (line) => formatEstimateMoney(line.unitCost),
    exportValue: (line) => line.unitCost,
  },
  {
    key: "price",
    header: "Price",
    className: "whitespace-nowrap text-right",
    render: (line) => formatEstimateMoney(line.unitPrice),
    exportValue: (line) => line.unitPrice,
  },
  {
    key: "margin",
    header: "Margin",
    className: "text-right",
    render: (line) =>
      line.unitPrice > 0
        ? `${estimateLineMargin(line.unitCost, line.unitPrice).toFixed(1)}%`
        : "—",
    exportValue: (line) =>
      line.unitPrice > 0
        ? estimateLineMargin(line.unitCost, line.unitPrice).toFixed(1)
        : "",
  },
  {
    key: "extended",
    header: "Ext. Price",
    className: "whitespace-nowrap text-right",
    render: (line) =>
      formatEstimateMoney(roundEstimateMoney(line.quantity * line.unitPrice)),
    exportValue: (line) => roundEstimateMoney(line.quantity * line.unitPrice),
  },
];

export function EstimateDetailLines({
  detail,
}: {
  detail: EstimateDetailRecord;
}) {
  const { record, lines, totals } = detail;
  return (
    <div className="space-y-4">
      <EstimateTable
        title="Line Items"
        rows={lines ?? []}
        columns={columns}
        filename={`${record.number}-v${record.version}-lines.csv`}
        empty={
          <RecordEmpty
            message={lines ? "No lines yet" : "Line items are not available"}
          />
        }
        controls={
          !record.immutable ? (
            <button
              type="button"
              className={recordOutline}
              disabled
              title="Estimate line editing requires a connected backend"
            >
              <Plus className="size-4" /> Add Line
            </button>
          ) : undefined
        }
      />
      <div className="flex justify-end">
        <dl className="wt-surface w-full space-y-2 p-4 text-sm sm:w-64">
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd>{totals ? formatEstimateMoney(totals.subtotal) : "—"}</dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Discount</dt>
            <dd>{totals ? `-${formatEstimateMoney(totals.discount)}` : "—"}</dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted-foreground">Tax rate %</dt>
            <dd>
              <input
                aria-label="Tax rate %"
                type="number"
                disabled
                value={totals?.taxRate ?? ""}
                placeholder="—"
                className={`${compactField} h-7 w-20 text-right text-xs disabled:opacity-60`}
              />
            </dd>
          </div>
          <div className="flex justify-between gap-3">
            <dt className="text-muted-foreground">Tax</dt>
            <dd>{totals ? formatEstimateMoney(totals.tax) : "—"}</dd>
          </div>
          <div className="flex justify-between gap-3 border-t border-border pt-2 font-semibold">
            <dt>Total</dt>
            <dd>{formatEstimateMoney(record.total)}</dd>
          </div>
          <div className="flex justify-between gap-3 text-xs text-muted-foreground">
            <dt>Est. Cost</dt>
            <dd>{totals ? formatEstimateMoney(totals.cost) : "—"}</dd>
          </div>
          <div className="flex justify-between gap-3 text-xs text-muted-foreground">
            <dt>Est. Profit</dt>
            <dd>
              {totals
                ? `${formatEstimateMoney(totals.profit)} (${totals.margin.toFixed(1)}%)`
                : "—"}
            </dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
