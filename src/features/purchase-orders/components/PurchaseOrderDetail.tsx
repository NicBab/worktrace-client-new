"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ClipboardList, Download, Trash2, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import { downloadCsv } from "@/lib/download-csv";
import type { PurchaseOrderDetailRecord, PurchaseOrderItemOption, PurchaseOrderLineRecord } from "../purchase-orders.types";
import { formatPurchaseOrderMoney, purchaseOrderTransitions } from "../purchase-orders.utils";
import { PurchaseOrderStatusBadge } from "./PurchaseOrderStatusBadge";
import { getPurchaseOrderApproval, getPurchaseOrderInformation, PurchaseOrderInformation } from "./PurchaseOrderInformation";
import { PurchaseOrderLines } from "./PurchaseOrderLines";
import { PurchaseOrderLineDetailDialog } from "./PurchaseOrderLineDetailDialog";
import { PurchaseOrderReceiveDialog } from "./PurchaseOrderReceiveDialog";
import { PurchaseOrderAddLineDialog } from "./PurchaseOrderAddLineDialog";

type Dialog = { kind: "record" | "receive"; line: PurchaseOrderLineRecord; } | { kind: "add"; };

export function PurchaseOrderDetail({ detail, items = [], preview = false }: {
  detail?: PurchaseOrderDetailRecord;
  items?: readonly PurchaseOrderItemOption[];
  preview?: boolean;
}) {
  const router = useRouter();
  const [dialog, setDialog] = useState<Dialog | null>(null);
  const [status, setStatus] = useState("");
  const back = () => router.push("/purchase-orders");
  if (!detail) {
    return (
      <section className="space-y-6">
        <PageHeader
          title="Purchase Orders"
          description="Purchase order details"
          breadcrumbs={["Purchase Orders"]}
          onBack={back}
          icon={<ClipboardList className="size-4" />}
        />
        <div className="wt-surface">
          <RecordEmpty
            icon={<ClipboardList className="size-5" />}
            message={preview ? "Purchase order not found" : "Purchase order data is not connected yet"}
          />
        </div>
      </section>
    );
  }
  const { order, lines } = detail;
  const canReceive = preview && ["ordered", "partially_received"].includes(order.status);
  const canEditLines = preview && order.status === "draft";
  return (
    <section className="space-y-6">
      <PageHeader title={order.poNumber} description={`${order.vendorName} · ${formatPurchaseOrderMoney(order.total)}`} breadcrumbs={["Purchase Orders", order.poNumber]} onBack={back} icon={<ClipboardList className="size-4" />} actions={
        <>
          <button type="button" className={recordOutline} onClick={() => downloadCsv(`${order.poNumber}.csv`, [
            ["Field", "Value"], ["PO #", order.poNumber], ["Vendor", order.vendorName], ["Status", order.status], ...getPurchaseOrderInformation(order), ...getPurchaseOrderApproval(order), ["Subtotal", order.subtotal], ["Tax", order.tax], ["Discount", order.discount], ["Grand Total", order.total], ["Notes", order.notes ?? ""],
          ])}><Download className="size-4" /> Export</button>
          <PurchaseOrderStatusBadge status={order.status} />
          {purchaseOrderTransitions[order.status].map((target) => {
            const label = target === "ordered" ? "Mark ordered" : target.replaceAll("_", " ");
            const unavailable = () => setStatus("Development preview — no purchase order status has been changed.");
            return target === "cancelled" ? <button key={target} type="button" className={recordOutline} disabled={!preview} onClick={unavailable}>
              <X className="size-4" />
              {label}
            </button> : <Button key={target} className="gap-2 text-sm" disabled={!preview} onClick={unavailable}>
              <Check className="size-4" />
              {label}
            </Button>;
          })}
          <button
            type="button"
            aria-label="Delete purchase order"
            disabled={!preview}
            className="grid size-9 place-items-center rounded-md text-muted-foreground hover:text-destructive wt-focus-ring disabled:opacity-50"
            onClick={() => setStatus("Development preview — no purchase order has been deleted.")}
          >
            <Trash2 className="size-4" />
          </button>
        </>
      } />
      {preview && <p role="status" className="text-xs text-muted-foreground">
        {status || "Development preview · sample record only. Changes are not saved."}
      </p>}
      <PurchaseOrderInformation order={order} />
      <PurchaseOrderLines
        order={order}
        lines={lines}
        onOpen={(line) => setDialog({ kind: "record", line })}
        onReceive={canReceive ? (line) => setDialog({ kind: "receive", line }) : undefined}
        onAdd={canEditLines ? () => setDialog({ kind: "add" }) : undefined}
        onRemove={canEditLines ? () => setStatus("Development preview — no line has been removed.") : undefined}
      />
      <SectionCard title="Notes"><p className="p-4 text-sm text-muted-foreground">{order.notes ?? "—"}</p></SectionCard>
      {dialog?.kind === "record" && <PurchaseOrderLineDetailDialog order={order} line={dialog.line} onClose={() => setDialog(null)} />}
      {dialog?.kind === "receive" && canReceive && <PurchaseOrderReceiveDialog key={dialog.line.id} line={dialog.line} onClose={() => setDialog(null)} />}
      {dialog?.kind === "add" && canEditLines && <PurchaseOrderAddLineDialog items={items} onClose={() => setDialog(null)} />}
    </section>
  );
}
