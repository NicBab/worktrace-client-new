import { SectionCard } from "@/components/ui/WorkspaceTable";
import { formatDateLabel } from "@/lib/date";
import type { PurchaseOrderRecord } from "../purchase-orders.types";
import { formatPurchaseOrderMoney as money } from "../purchase-orders.utils";

export function getPurchaseOrderInformation(order: PurchaseOrderRecord): [string, string][] {
  return [
    ["Job", order.jobNumber ?? (order.jobType === "general" ? "General expense" : "—")],
    ["Customer", order.customerName ?? "—"],
    ["Requested By", order.requesterName ?? "—"],
    ["Buyer", order.buyerName ?? "—"],
    ["Warehouse", order.warehouseName ?? "—"],
    ["Expected Date", formatDateLabel(order.expectedDate ?? "")],
    ["Shipping Method", order.shippingMethod ?? "—"],
    ["Payment Terms", order.paymentTerms ?? "—"],
  ];
}

export function getPurchaseOrderApproval(order: PurchaseOrderRecord): [string, string][] {
  return [
    ["Approval Required", order.approvalRequired === undefined ? "—" : order.approvalRequired ? "Yes" : "No"],
    ["Submitted", formatDateLabel(order.submittedDate ?? "")],
    ["Approved By", order.approvedBy ?? "—"],
    ["Approved At", formatDateLabel(order.approvedDate ?? "")],
    ["Ordered At", formatDateLabel(order.orderedDate ?? "")],
  ];
}

function InformationRows({ rows }: { rows: readonly [string, string][]; }) {
  return (
    <dl className="space-y-2 text-sm">
      {rows.map(([label, value]) => (
        <div key={label} className="flex items-start justify-between gap-3">
          <dt className="text-muted-foreground">{label}</dt>
          <dd className="min-w-0 break-words text-right">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function PurchaseOrderInformation({ order }: { order: PurchaseOrderRecord; }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <SectionCard title="PO Information">
        <div className="p-4"><InformationRows rows={getPurchaseOrderInformation(order)} /></div>
      </SectionCard>
      <SectionCard title="Approval">
        <div className="p-4"><InformationRows rows={getPurchaseOrderApproval(order)} /></div>
      </SectionCard>
      <SectionCard title="Totals">
        <div className="p-4">
          <InformationRows rows={[["Subtotal", money(order.subtotal)], ["Tax", money(order.tax)], ["Discount", `-${money(order.discount)}`]]} />
          <div className="mt-2 flex justify-between gap-3 border-t border-border pt-2 text-sm font-medium">
            <span>Grand Total</span>
            <span className="font-semibold tabular-nums">{money(order.total)}</span>
          </div>
        </div>
      </SectionCard>
    </div>
  );
}
