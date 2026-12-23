"use client";

import { Download } from "lucide-react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { recordOutline, RecordEmpty } from "@/components/ui/RecordPanel";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import { downloadCsv } from "@/lib/download-csv";
import { formatCurrency } from "@/lib/format-currency";
import type { ChangeOrderDetailRecord } from "../change-orders.types";
import {
  changeOrderStatusLabels,
  formatScheduleImpact,
} from "../change-orders.utils";
import { ChangeOrderStatusBadge } from "./ChangeOrderStatusBadge";
import { ChangeOrderLines } from "./ChangeOrderLines";

export function ChangeOrderDetail({
  detail,
  preview = false,
}: {
  detail?: ChangeOrderDetailRecord;
  preview?: boolean;
}) {
  const router = useRouter();
  const back = () => router.push("/financial/change-orders");
  if (!detail)
    return (
      <section className="space-y-5">
        <PageHeader
          title="Change Order"
          description="Change order record"
          breadcrumbs={["Change Orders"]}
          onBack={back}
        />
        <div className="wt-surface">
          <RecordEmpty
            message={
              preview
                ? "Change order not found"
                : "Change order data is not connected yet"
            }
          />
        </div>
      </section>
    );
  const record = detail;
  const exportRecord = () =>
    downloadCsv(`${record.number}-v${record.version}.csv`, [
      ["Field", "Value"],
      ["Number", record.number],
      ["Version", record.version],
      ["Customer", record.customer ?? ""],
      ["Project", record.project],
      ["Title", record.title],
      ["Status", changeOrderStatusLabels[record.status]],
      ["Price Impact", record.priceImpact],
      ["Cost Impact", record.costImpact ?? ""],
      ["Schedule Impact (days)", record.scheduleImpactDays ?? ""],
      ["Description", record.description ?? ""],
      ["Reason", record.reason],
      ["Requested By", record.requestedBy ?? ""],
      ...(record.lines?.length
        ? [
            ["", "", "", "", ""],
            ["Type", "Description", "Qty", "Unit Price", "Ext. Price"],
            ...record.lines.map((line) => [
              line.type,
              line.description,
              line.quantity,
              line.unitPrice,
              line.amount,
            ]),
          ]
        : []),
    ]);
  return (
    <section className="space-y-5">
      <PageHeader
        title={`${record.number} — v${record.version}`}
        description={record.title}
        breadcrumbs={["Change Orders", record.number]}
        onBack={back}
        actions={
          <button
            type="button"
            className={recordOutline}
            onClick={exportRecord}
          >
            <Download className="size-4" /> Export
          </button>
        }
      />
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <ChangeOrderStatusBadge status={record.status} />
        {record.customer && (
          <>
            <span aria-hidden="true">·</span>
            <span>{record.customer}</span>
          </>
        )}
        <span aria-hidden="true">·</span>
        <span>{record.project}</span>
        <span aria-hidden="true">·</span>
        <span>Price Impact: {formatCurrency(record.priceImpact)}</span>
        <span aria-hidden="true">·</span>
        <span>Cost Impact: {formatCurrency(record.costImpact)}</span>
        <span aria-hidden="true">·</span>
        <span>Schedule: {formatScheduleImpact(record.scheduleImpactDays)}</span>
      </div>
      <SectionCard title="Description">
        <div className="space-y-4 p-4 text-sm">
          <p>{record.description ?? "—"}</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <p>
              <span className="text-muted-foreground">Reason:</span>{" "}
              {record.reason}
            </p>
            <p>
              <span className="text-muted-foreground">Requested By:</span>{" "}
              {record.requestedBy ?? "—"}
            </p>
          </div>
        </div>
      </SectionCard>
      <ChangeOrderLines lines={record.lines} />
    </section>
  );
}
