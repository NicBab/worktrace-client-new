"use client";
import { useState } from "react";
import { CheckSquare } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import { Button } from "@/components/ui/Button";
import { RecordEmpty, recordOutline } from "@/components/ui/RecordPanel";
import type { CustomerApproval } from "../customer-approvals.types";
const groups = [
  { kind: "estimate", name: "Estimates" },
  { kind: "change-order", name: "Change Orders" },
  { kind: "invoice", name: "Invoices" },
] as const;
export function CustomerApprovals({
  items,
  onBack,
  onDecision,
}: {
  items?: readonly CustomerApproval[];
  onBack?: () => void;
  onDecision?: (
    item: CustomerApproval,
    decision: "approve" | "reject",
  ) => Promise<void>;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function decide(
    item: CustomerApproval,
    decision: "approve" | "reject",
  ) {
    if (
      !item.canReview ||
      !onDecision ||
      busy ||
      !window.confirm(
        `Confirm ${decision === "approve" ? "approval" : "rejection"} of ${item.number}?`,
      )
    )
      return;
    setBusy(true);
    setError("");
    try {
      await onDecision(item, decision);
    } catch {
      setError("Unable to save decision. Try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="max-w-5xl space-y-4">
      <PageHeader
        title="Approvals"
        description="Review and approve pending estimates, change orders and invoices"
        breadcrumbs={[]}
        icon={<CheckSquare className="size-4" />}
        onBack={onBack}
      />
      {error && (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      )}
      {groups.map((group) => {
        const records = items?.filter((r) => r.kind === group.kind);
        return (
          <SectionCard
            key={group.kind}
            title={`Pending ${group.name} (${records?.length ?? "—"})`}
          >
            {records?.length ? (
              records.map((r) => (
                <div
                  key={r.id}
                  className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-4 last:border-b-0"
                >
                  <div>
                    <p className="text-sm font-medium">{r.title}</p>
                    <p className="mt-1 font-mono text-xs text-muted-foreground">
                      {r.number} · {r.total}
                    </p>
                  </div>
                  {r.canReview && (
                    <div className="flex gap-2">
                      <button
                        className={recordOutline}
                        disabled={!onDecision || busy}
                        onClick={() => void decide(r, "reject")}
                      >
                        Reject
                      </button>
                      <Button
                        className="text-sm"
                        disabled={!onDecision || busy}
                        onClick={() => void decide(r, "approve")}
                      >
                        Approve
                      </Button>
                    </div>
                  )}
                </div>
              ))
            ) : (
              <RecordEmpty
                message={
                  records
                    ? `No pending ${group.name.toLowerCase()}`
                    : "Business data is not connected yet."
                }
              />
            )}
          </SectionCard>
        );
      })}
    </div>
  );
}
