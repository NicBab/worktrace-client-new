"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Download,
  FileCheck,
  FileText,
  GitBranch,
  Send,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import { recordOutline, RecordEmpty } from "@/components/ui/RecordPanel";
import { SectionTabs } from "@/components/ui/SectionTabs";
import { formatDateLabel } from "@/lib/date";
import { downloadCsv } from "@/lib/download-csv";
import type { EstimateDetailRecord } from "../estimates.types";
import { estimateStatusLabels, formatEstimateMoney } from "../estimates.utils";
import { EstimateStatusBadge } from "./EstimateStatusBadge";
import { EstimateDetailLines } from "./EstimateDetailLines";
import {
  EstimateDetailInformation,
  EstimateHistory,
} from "./EstimateDetailInformation";

const tabs = [
  { key: "lines", label: "Lines", icon: FileText },
  { key: "details", label: "Details", icon: FileCheck },
  { key: "approvals", label: "Approvals", icon: CheckCircle2 },
  { key: "response", label: "Customer Response", icon: Send },
] as const;

type EstimateTab = (typeof tabs)[number]["key"];

export function EstimateDetail({
  detail,
  preview = false,
}: {
  detail?: EstimateDetailRecord;
  preview?: boolean;
}) {
  const router = useRouter();
  const [tab, setTab] = useState<EstimateTab>("lines");
  const [notice, setNotice] = useState("");
  const back = () => router.push("/financial/estimates");

  if (!detail)
    return (
      <section className="space-y-5">
        <PageHeader
          title="Estimate"
          description="Estimate record"
          breadcrumbs={["Estimates"]}
          onBack={back}
        />
        <div className="wt-surface">
          <RecordEmpty
            message={
              preview
                ? "Estimate not found"
                : "Estimate data is not connected yet"
            }
          />
        </div>
      </section>
    );

  const { record, totals } = detail;
  const action =
    record.status === "draft"
      ? { label: "Approve for Sending", icon: FileCheck }
      : record.status === "approved_for_sending"
        ? { label: "Send to Customer", icon: Send }
        : record.status === "sent"
          ? { label: "Mark Accepted", icon: CheckCircle2 }
          : record.status === "accepted"
            ? { label: "Revise", icon: GitBranch }
            : undefined;

  function exportRecord() {
    downloadCsv(`${record.number}-v${record.version}.csv`, [
      ["Field", "Value"],
      ["Number", record.number],
      ["Version", record.version],
      ["Customer", record.customer],
      ["Title", record.title],
      ["Status", estimateStatusLabels[record.status]],
      ["Prepared By", record.preparedBy ?? ""],
      ["Expires", record.expirationDate ?? ""],
      ["Site", detail?.site ?? ""],
      ["Project", detail?.project ?? ""],
      ["Billing Method", detail?.billingMethod ?? ""],
      ["Issue Date", detail?.issueDate ?? ""],
      ["Salesperson", detail?.salesperson ?? ""],
      ["Subtotal", totals?.subtotal ?? ""],
      ["Discount", totals?.discount ?? ""],
      ["Tax", totals?.tax ?? ""],
      ["Total", record.total],
      ["Estimated Cost", totals?.cost ?? ""],
      ["Expected Profit", totals?.profit ?? ""],
      ["Scope", detail?.scope ?? ""],
      ["Assumptions", detail?.assumptions ?? ""],
      ["Exclusions", detail?.exclusions ?? ""],
    ]);
  }

  return (
    <section className="space-y-5">
      <PageHeader
        title={`${record.number} — v${record.version}`}
        description={record.title}
        breadcrumbs={["Estimates", record.number]}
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
            {action && (
              <Button
                className="gap-2 text-sm"
                disabled={!preview}
                onClick={() =>
                  setNotice(
                    `Development preview — ${action.label.toLowerCase()} requires a connected backend. No estimate change was saved.`,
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
        <EstimateStatusBadge status={record.status} />
        <span>{record.customer}</span>
        <span aria-hidden="true">·</span>
        <span>Total: {formatEstimateMoney(record.total)}</span>
        {record.expirationDate && (
          <>
            <span aria-hidden="true">·</span>
            <span>Expires {formatDateLabel(record.expirationDate)}</span>
          </>
        )}
        {record.immutable && (
          <span className="rounded border border-amber-500/20 bg-amber-500/10 px-2 py-0.5 text-xs text-amber-400 [.theme-light_&]:text-amber-700">
            Immutable
          </span>
        )}
      </div>
      {notice && (
        <p role="status" className="text-xs text-muted-foreground">
          {notice}
        </p>
      )}
      <div className="space-y-2">
        <SectionTabs
          tabs={tabs}
          label="Estimate sections"
          value={tab}
          onChange={setTab}
        />
        {tab === "lines" && <EstimateDetailLines detail={detail} />}
        {tab === "details" && <EstimateDetailInformation detail={detail} />}
        {tab === "approvals" && (
          <EstimateHistory
            title="Approval History"
            entries={detail.approvals}
            empty="No approvals yet"
            unavailable="Approval history is not available"
          />
        )}
        {tab === "response" && (
          <EstimateHistory
            title="Customer Responses"
            entries={detail.responses}
            empty="No customer responses yet"
            unavailable="Customer responses are not available"
          />
        )}
      </div>
    </section>
  );
}
