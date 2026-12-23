"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Ban,
  CheckCircle2,
  Download,
  FileText,
  Receipt,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { recordOutline, RecordEmpty } from "@/components/ui/RecordPanel";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { downloadCsv } from "@/lib/download-csv";
import { formatDateLabel } from "@/lib/date";
import { formatCurrency } from "@/lib/format-currency";
import type { InvoiceDetailRecord } from "../invoices.types";
import {
  canVoidInvoice,
  invoiceBillingLabels,
  invoiceDeliveryLabels,
  invoiceStatusLabels,
  invoiceSyncLabels,
} from "../invoices.utils";
import { InvoiceStatusBadge, InvoiceSyncBadge } from "./InvoiceBadges";
import { InvoiceDetailLines } from "./InvoiceDetailLines";
import {
  InvoiceDetailInformation,
  InvoiceApprovalHistory,
  InvoiceVoidInformation,
} from "./InvoiceDetailInformation";
import { InvoiceVoidForm } from "./InvoiceVoidForm";

const tabs = [
  { key: "lines", label: "Lines", icon: Receipt },
  { key: "details", label: "Details", icon: FileText },
  { key: "approvals", label: "Approvals", icon: CheckCircle2 },
  { key: "void", label: "Void Info", icon: Ban },
] as const;
type InvoiceTab = (typeof tabs)[number]["key"];

export function InvoiceDetail({
  record,
  preview = false,
}: {
  record?: InvoiceDetailRecord;
  preview?: boolean;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<InvoiceTab>("lines");
  const [notice, setNotice] = useState("");
  const back = () => router.push("/financial/invoices");
  if (!record)
    return (
      <section className="space-y-5">
        <PageHeader
          title="Invoice"
          description="Invoice record"
          breadcrumbs={["Invoices"]}
          onBack={back}
        />
        <div className="wt-surface">
          <RecordEmpty
            message={
              preview
                ? "Invoice not found"
                : "Invoice data is not connected yet"
            }
          />
        </div>
      </section>
    );
  const { totals } = record;
  const exportRecord = () =>
    downloadCsv(`${record.number}.csv`, [
      ["Field", "Value"],
      ["Number", record.number],
      ["Customer", record.customerName],
      ["Project", record.projectName ?? ""],
      ["Status", invoiceStatusLabels[record.status]],
      [
        "Billing Method",
        record.billingMethod ? invoiceBillingLabels[record.billingMethod] : "",
      ],
      ["Customer PO", record.customerPoNumber ?? ""],
      ["Invoice Date", record.invoiceDate ?? ""],
      ["Due Date", record.dueDate ?? ""],
      [
        "Delivery",
        record.deliveryStatus
          ? invoiceDeliveryLabels[record.deliveryStatus]
          : "",
      ],
      ["Sent At", record.deliverySentAt ?? ""],
      [
        "Sync",
        record.accountingSyncStatus
          ? invoiceSyncLabels[record.accountingSyncStatus]
          : "",
      ],
      ["Subtotal", totals?.subtotal ?? ""],
      ["Discount", totals?.discount ?? ""],
      ["Tax", totals?.tax ?? ""],
      ["Retainage", totals?.retainage ?? ""],
      ["Total", record.total],
      ["Paid", totals?.paid ?? ""],
      ["Credits", totals?.credits ?? ""],
      ["Balance Due", record.balanceDue],
      ["Customer Message", record.customerMessage ?? ""],
      ["Internal Notes", record.internalNotes ?? ""],
    ]);
  const action = record.isImmutable
    ? undefined
    : record.status === "draft" || record.status === "internal_review"
      ? { label: "Approve", icon: CheckCircle2 }
      : record.status === "approved"
        ? { label: "Send", icon: Send }
        : undefined;
  return (
    <section className="space-y-5">
      <PageHeader
        title={record.number}
        description={record.customerName}
        breadcrumbs={["Invoices", record.number]}
        onBack={back}
        actions={
          <>
            <button
              type="button"
              className={recordOutline}
              onClick={exportRecord}
            >
              <Download className="size-4" /> Export
            </button>
            {preview && action && (
              <Button
                className="gap-2 text-sm"
                onClick={() =>
                  setNotice(
                    `Development preview — ${action.label.toLowerCase()} requires a connected backend. No invoice change was saved.`,
                  )
                }
              >
                <action.icon className="size-4" /> {action.label}
              </Button>
            )}
          </>
        }
      />
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <InvoiceStatusBadge status={record.status} />
        <span>Due: {formatDateLabel(record.dueDate ?? "")}</span>
        <span aria-hidden="true">·</span>
        <span>Total: {formatCurrency(record.total)}</span>
        <span aria-hidden="true">·</span>
        <span>Balance: {formatCurrency(record.balanceDue)}</span>
        {record.accountingSyncStatus &&
          record.accountingSyncStatus !== "not_synced" && (
            <InvoiceSyncBadge status={record.accountingSyncStatus} />
          )}
      </div>
      {notice && (
        <p role="status" className="text-xs text-muted-foreground">
          {notice}
        </p>
      )}
      <div className="space-y-2">
        <SectionTabs
          tabs={record.status === "voided" ? tabs : tabs.slice(0, 3)}
          value={tab}
          onChange={setTab}
          label="Invoice sections"
        />
        {tab === "lines" && (
          <InvoiceDetailLines
            record={record}
            preview={preview}
            onNotice={setNotice}
          />
        )}
        {tab === "details" && <InvoiceDetailInformation record={record} />}
        {tab === "approvals" && (
          <InvoiceApprovalHistory approvals={record.approvals} />
        )}
        {tab === "void" && record.status === "voided" && (
          <InvoiceVoidInformation record={record} />
        )}
      </div>
      {preview && canVoidInvoice(record) && (
        <InvoiceVoidForm
          onVoid={() =>
            setNotice(
              "Development preview — no invoice was voided. No change was saved.",
            )
          }
        />
      )}
    </section>
  );
}
