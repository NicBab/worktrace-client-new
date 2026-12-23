"use client";

import { useRouter } from "next/navigation";
import { Plus, Receipt } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import type { InvoiceRecord } from "../invoices.types";
import { InvoiceMetrics } from "./InvoiceMetrics";
import { InvoicesListTable } from "./InvoicesListTable";

export function InvoicesView({
  records,
  preview = false,
}: {
  records?: readonly InvoiceRecord[];
  preview?: boolean;
}) {
  const router = useRouter();
  return (
    <section className="space-y-5">
      <PageHeader
        title="Invoices"
        description="Generate, approve, and deliver invoices to customers."
        breadcrumbs={[]}
        icon={<Receipt className="size-4" />}
        actions={
          <Button
            className="gap-2 text-sm"
            disabled={!preview}
            onClick={() => router.push("/financial/invoices/new")}
          >
            <Plus className="size-4" /> New Invoice
          </Button>
        }
      />
      {preview && (
        <p role="status" className="text-xs text-muted-foreground">
          Development preview · sample records only. Changes are not saved.
        </p>
      )}
      <InvoiceMetrics records={records} />
      <InvoicesListTable
        records={records}
        onOpen={
          records
            ? (record) =>
                router.push(
                  `/financial/invoices/${encodeURIComponent(record.id)}`,
                )
            : undefined
        }
      />
    </section>
  );
}
