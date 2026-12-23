import { RecordFields } from "@/components/ui/RecordPanel";
import { SectionCard } from "@/components/ui/WorkspaceTable";
import { formatDateLabel } from "@/lib/date";
import type {
  EstimateDetailRecord,
  EstimateHistoryEntry,
} from "../estimates.types";

export function EstimateDetailInformation({
  detail,
}: {
  detail: EstimateDetailRecord;
}) {
  const { record } = detail;
  return (
    <SectionCard title="Estimate Details">
      <RecordFields
        fields={[
          { label: "Customer", value: record.customer },
          { label: "Site", value: detail.site },
          { label: "Project", value: detail.project },
          { label: "Billing Method", value: detail.billingMethod },
          {
            label: "Issue Date",
            value: formatDateLabel(detail.issueDate ?? ""),
          },
          {
            label: "Expiration",
            value: formatDateLabel(record.expirationDate ?? ""),
          },
          { label: "Prepared By", value: record.preparedBy },
          { label: "Salesperson", value: detail.salesperson },
          ...(
            [
              ["Customer PO Number", detail.customerPoNumber],
              ["Summary", detail.summary],
              ["Scope", detail.scope],
              ["Assumptions", detail.assumptions],
              ["Exclusions", detail.exclusions],
              ["Customer Responsibilities", detail.customerResponsibilities],
              ["Warranty Terms", detail.warrantyTerms],
              ["Internal Notes", detail.internalNotes],
            ] as const
          )
            .filter(([, value]) => value)
            .map(([label, value]) => ({ label, value, wide: true })),
        ]}
      />
    </SectionCard>
  );
}

export function EstimateHistory({
  title,
  entries,
  empty,
  unavailable,
}: {
  title: string;
  entries?: readonly EstimateHistoryEntry[];
  empty: string;
  unavailable: string;
}) {
  return (
    <SectionCard title={title}>
      {entries?.length ? (
        <ul className="divide-y divide-border">
          {entries.map((entry) => (
            <li key={entry.id} className="space-y-1 p-4 text-sm">
              <p className="font-medium">{entry.decision}</p>
              <p className="text-xs text-muted-foreground">
                {entry.actor ?? "—"} · {formatDateLabel(entry.date ?? "")}
              </p>
              {entry.notes && <p>{entry.notes}</p>}
            </li>
          ))}
        </ul>
      ) : (
        <div className="grid min-h-32 place-items-center px-4 py-12 text-center text-sm font-medium">
          {entries ? empty : unavailable}
        </div>
      )}
    </SectionCard>
  );
}
