"use client";
import { useState } from "react";
import { FileText, Check, X } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import {
  RecordPanel,
  RecordBadge,
  RecordMetrics,
  RecordRow,
  LineItems,
  recordOutline,
} from "@/components/ui/RecordPanel";
import type { CustomerEstimate } from "../customer-estimates.types";
export function CustomerEstimates({
  items,
  onBack,
  onDecision,
}: {
  items?: readonly CustomerEstimate[];
  onBack?: () => void;
  onDecision?: (id: string, decision: "approve" | "reject") => Promise<void>;
}) {
  const [selected, setSelected] = useState<string | null>(null);
  const record = items?.find((x) => x.id === selected);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function decide(decision: "approve" | "reject") {
    if (!record?.canReview || !onDecision || busy) return;
    if (
      !window.confirm(
        decision === "approve" ? "Confirm approval?" : "Confirm rejection?",
      )
    )
      return;
    setBusy(true);
    setError("");
    try {
      await onDecision(record.id, decision);
    } catch {
      setError("Unable to save decision. Try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="max-w-5xl space-y-4">
      {record ? (
        <>
          <PageHeader
            title={record.title}
            description={record.number}
            breadcrumbs={["Estimates", record.number]}
            icon={<FileText className="size-4" />}
            onBack={() => {
              setSelected(null);
              setError("");
            }}
            actions={
              <>
                <RecordBadge status={record.status} />
                {record.canReview && (
                  <>
                    <button
                      className={recordOutline}
                      disabled={!onDecision || busy}
                      onClick={() => void decide("reject")}
                    >
                      <X className="size-4" />
                      Reject
                    </button>
                    <Button
                      disabled={!onDecision || busy}
                      onClick={() => void decide("approve")}
                    >
                      <Check className="mr-2 size-4" />
                      Accept
                    </Button>
                  </>
                )}
              </>
            }
          />
          {error && (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          )}
          <RecordMetrics
            fields={[
              { label: "Issue Date", value: record.issueDate },
              { label: "Valid Until", value: record.validUntil },
              {
                label: "Status",
                value: <RecordBadge status={record.status} />,
              },
              {
                label: "Total",
                value: <span className="text-primary">{record.total}</span>,
              },
            ]}
          />
          <LineItems
            title="Estimate Details"
            items={record.items}
            total={record.total}
            amountLabel="Total"
          />
        </>
      ) : (
        <>
          <PageHeader
            title="Estimates"
            description="Review and approve estimates for your projects"
            breadcrumbs={[]}
            icon={<FileText className="size-4" />}
            onBack={onBack}
          />
          <RecordPanel
            items={items}
            noun="estimates"
            searchText={(r) => [r.number, r.title, r.status].join(" ")}
            renderRow={(r) => (
              <RecordRow
                key={r.id}
                title={r.title}
                subtitle={r.number + " · " + (r.issueDate ?? "—")}
                aside={
                  <>
                    <span className="text-sm font-medium text-primary">
                      {r.total}
                    </span>
                    <RecordBadge
                      status={r.status}
                      highlighted={["accepted", "paid"].includes(
                        r.status.toLowerCase(),
                      )}
                    />
                  </>
                }
                onOpen={() => setSelected(r.id)}
              />
            )}
          />
        </>
      )}
    </div>
  );
}
