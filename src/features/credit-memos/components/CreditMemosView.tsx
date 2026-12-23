"use client";
import { useState } from "react";
import { Receipt } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import type { CreditMemoDetailRecord } from "../credit-memos.types";
import { CreditMemosTable } from "./CreditMemosTable";
import { CreditMemoRecordDialog } from "./CreditMemoRecordDialog";

export function CreditMemosView({
  records,
  preview = false,
}: {
  records?: readonly CreditMemoDetailRecord[];
  preview?: boolean;
}) {
  const [selected, setSelected] = useState<CreditMemoDetailRecord>();
  return (
    <section className="space-y-5">
      <PageHeader
        title="Credit Memos"
        description="Controlled credit workflows for billing corrections and customer concessions."
        breadcrumbs={[]}
        icon={<Receipt className="size-4" />}
      />
      {preview && (
        <p role="status" className="text-xs text-muted-foreground">
          Development preview · sample records only.
        </p>
      )}
      <CreditMemosTable
        records={records}
        onOpen={records ? setSelected : undefined}
      />
      {selected && (
        <CreditMemoRecordDialog
          record={selected}
          onClose={() => setSelected(undefined)}
        />
      )}
    </section>
  );
}
