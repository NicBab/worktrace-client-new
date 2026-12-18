"use client";
import {
  RecordPanel,
  RecordRow,
  RecordBadge,
} from "@/components/ui/RecordPanel";
import type { CustomerDocument } from "../customer-documents.types";
export function CustomerDocumentList({
  documents,
  onOpenDocument,
}: {
  documents?: readonly CustomerDocument[];
  onOpenDocument?: (id: string) => void;
}) {
  return (
    <RecordPanel
      items={documents}
      noun="documents"
      searchText={(r) => [r.title, r.number, r.fileType].join(" ")}
      renderRow={(r) => (
        <RecordRow
          key={r.id}
          title={r.title}
          subtitle={[r.number, r.updated].filter(Boolean).join(" · ")}
          aside={r.fileType ? <RecordBadge status={r.fileType} /> : undefined}
          onOpen={onOpenDocument ? () => onOpenDocument(r.id) : undefined}
        />
      )}
    />
  );
}
