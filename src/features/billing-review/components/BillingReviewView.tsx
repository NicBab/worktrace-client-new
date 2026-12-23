"use client";

import { useState } from "react";
import { ClipboardCheck } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import type {
  BillingCandidate,
  BillingReviewAction,
} from "../billing-review.types";
import { BillingReviewMetrics } from "./BillingReviewMetrics";
import { BillingReviewTable } from "./BillingReviewTable";
import { BillingReviewRecordDialog } from "./BillingReviewRecordDialog";
import { BillingReviewActionDialog } from "./BillingReviewActionDialog";

export function BillingReviewView({
  records,
  preview = false,
}: {
  records?: readonly BillingCandidate[];
  preview?: boolean;
}) {
  const [selected, setSelected] = useState<BillingCandidate>();
  const [action, setAction] = useState<{
    record: BillingCandidate;
    kind: BillingReviewAction;
  }>();
  const [notice, setNotice] = useState("");
  return (
    <section className="space-y-5">
      <PageHeader
        title="Billing Review"
        description="Convert approved field records into invoice-ready charges."
        breadcrumbs={[]}
        icon={<ClipboardCheck className="size-4" />}
      />
      {preview && (
        <p role="status" className="text-xs text-muted-foreground">
          Development preview · sample records only. Changes are not saved.
        </p>
      )}
      <BillingReviewMetrics records={records} />
      {notice && (
        <p role="status" className="text-xs text-muted-foreground">
          {notice}
        </p>
      )}
      <BillingReviewTable
        records={records}
        onOpen={records ? setSelected : undefined}
        onAction={
          preview
            ? (record, kind) => {
                setNotice("");
                setAction({ record, kind });
              }
            : undefined
        }
      />
      {selected && (
        <BillingReviewRecordDialog
          record={selected}
          onClose={() => setSelected(undefined)}
        />
      )}
      {action && (
        <BillingReviewActionDialog
          key={`${action.record.id}-${action.kind}`}
          record={action.record}
          action={action.kind}
          onClose={() => setAction(undefined)}
          onConfirm={() => {
            setNotice(
              `Development preview — no billing candidate was ${action.kind === "hold" ? "held" : "approved"}. No change was saved.`,
            );
            setAction(undefined);
          }}
        />
      )}
    </section>
  );
}
