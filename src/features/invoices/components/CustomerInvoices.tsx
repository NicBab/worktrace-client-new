"use client";
import { useState } from "react";
import { Receipt, Check, X } from "lucide-react";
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
import type { CustomerInvoice } from "../customer-invoices.types";
export function CustomerInvoices({
  items,
  onBack,
  onDecision,
}: {
  items?: readonly CustomerInvoice[];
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
            title={record.number}
            description={"Issued " + (record.issueDate ?? "—")}
            breadcrumbs={["Invoices", record.number]}
            icon={<Receipt className="size-4" />}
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
                      Approve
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
              { label: "Due Date", value: record.dueDate },
              { label: "Total", value: record.total },
              {
                label: "Balance Due",
                value: (
                  <span className="text-primary">{record.balanceDue}</span>
                ),
              },
            ]}
          />
          <LineItems
            title="Line Items"
            items={record.items}
            total={record.total}
            amountLabel="Amount"
          />
        </>
      ) : (
        <>
          <PageHeader
            title="Invoices"
            description="View and review your invoices"
            breadcrumbs={[]}
            icon={<Receipt className="size-4" />}
            onBack={onBack}
          />
          <RecordPanel
            items={items}
            noun="invoices"
            status={(r) => r.status}
            searchText={(r) => [r.number, r.status].join(" ")}
            renderRow={(r) => (
              <RecordRow
                key={r.id}
                title={r.number}
                subtitle={
                  "Issued " +
                  (r.issueDate ?? "—") +
                  " · Due " +
                  (r.dueDate ?? "—")
                }
                aside={
                  <>
                    <span className="text-sm font-medium text-primary">
                      {r.balanceDue}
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
