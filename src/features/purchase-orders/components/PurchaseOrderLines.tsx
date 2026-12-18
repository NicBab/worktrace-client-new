"use client";

import { useState } from "react";
import { Plus, Truck, Trash2, ClipboardList } from "lucide-react";
import { DataTable } from "@/components/ui/WorkspaceTable";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import type { PurchaseOrderLineRecord, PurchaseOrderRecord } from "../purchase-orders.types";
import { formatPurchaseOrderMoney as money } from "../purchase-orders.utils";
import { PurchaseOrderStatusBadge, purchaseOrderStatusLabels } from "./PurchaseOrderStatusBadge";
import { PurchaseOrderTableTools, type PurchaseOrderColumn } from "./PurchaseOrderTableTools";

export function PurchaseOrderLines({ order, lines, onOpen, onReceive, onAdd, onRemove }: {
  order: PurchaseOrderRecord;
  lines: readonly PurchaseOrderLineRecord[];
  onOpen: (line: PurchaseOrderLineRecord) => void;
  onReceive?: (line: PurchaseOrderLineRecord) => void;
  onAdd?: () => void;
  onRemove?: (line: PurchaseOrderLineRecord) => void;
}) {
  const columns: PurchaseOrderColumn<PurchaseOrderLineRecord>[] = [
    {
      key: "number",
      header: "Item #",
      render: (line) => <span className="whitespace-nowrap font-mono text-xs">{line.itemNumber}</span>,
      exportValue: (line) => line.itemNumber
    },
    {
      key: "description",
      header: "Description",
      render: (line) => <div className="min-w-40">
        <p className="font-medium">{line.itemName}</p>
        {line.description && <p className="text-xs text-muted-foreground">{line.description}</p>}
      </div>,
      exportValue: (line) => [line.itemName, line.description].filter(Boolean).join(" — ")
    },
    {
      key: "ordered",
      header: "Ordered",
      render: (line) => line.quantity,
      exportValue: (line) => line.quantity
    },
    {
      key: "received",
      header: "Received",
      render: (line) => <span className="text-muted-foreground">{line.receivedQuantity}</span>,
      exportValue: (line) => line.receivedQuantity
    },
    {
      key: "remaining",
      header: "Remaining",
      render: (line) => line.remainingQuantity,
      exportValue: (line) => line.remainingQuantity
    },
    {
      key: "unitCost",
      header: "Unit Cost",
      render: (line) => money(line.unitCost),
      exportValue: (line) => line.unitCost
    },
    {
      key: "total",
      header: "Total",
      render: (line) => money(line.lineTotal),
      exportValue: (line) => line.lineTotal
    },
    {
      key: "status",
      header: "Status",
      render: (line) => <PurchaseOrderStatusBadge status={line.status} />,
      exportValue: (line) => purchaseOrderStatusLabels[line.status]
    },
    {
      key: "actions", header: "actions", render: (line) => (
        <div className="flex items-center gap-2">
          {onReceive && line.remainingQuantity > 0 && line.status !== "cancelled" && <button
            type="button"
            className={`${recordOutline} whitespace-nowrap px-2 py-1.5 text-xs`}
            onClick={() => onReceive(line)}
          ><Truck className="size-3.5" /> Receive</button>}
          {onRemove && <button
            type="button"
            aria-label={`Remove ${line.itemNumber}`}
            className="grid size-8 place-items-center rounded-md text-muted-foreground hover:text-destructive wt-focus-ring"
            onClick={() => onRemove(line)}
          >
            <Trash2 className="size-4" />
          </button>}
        </div>
      )
    },
  ];
  const [hiddenColumns, setHiddenColumns] = useState<string[]>([]);
  const visible = columns.filter((column) => !hiddenColumns.includes(column.key));
  return (
    <section className="wt-surface">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3">
        <div>
          <h2 className="text-sm font-medium">PO Lines</h2>
          <p className="mt-0.5 text-xs text-muted-foreground">{lines.length} line {lines.length === 1 ? "item" : "items"}</p>
        </div>
        {onAdd && <button type="button" className={recordOutline} onClick={onAdd}><Plus className="size-4" /> Add Line</button>}
      </header>
      <PurchaseOrderTableTools
        columns={columns}
        hiddenColumns={hiddenColumns}
        onToggle={(key, checked) => setHiddenColumns((previous) => checked ? previous.filter((column) => column !== key) : [...previous, key])}
        rows={lines}
        requiredKey="number"
        filename={`${order.poNumber}-lines.csv`}
      />
      <DataTable
        columns={visible}
        data={[...lines]}
        onRowClick={onOpen}
        empty={<RecordEmpty
          icon={<ClipboardList className="size-5" />}
          message="No line items shown"
          detail="No line records are available for this purchase order."
        />}
      />
    </section>
  );
}
