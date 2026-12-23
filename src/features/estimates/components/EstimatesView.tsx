"use client";

import { useRouter } from "next/navigation";
import { FileText, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";
import type { EstimateRecord } from "../estimates.types";
import { EstimateMetrics } from "./EstimateMetrics";
import { EstimatesListTable } from "./EstimatesListTable";

export function EstimatesView({
  records,
  pipeline,
  preview = false,
}: {
  records?: readonly EstimateRecord[];
  pipeline?: number;
  preview?: boolean;
}) {
  const router = useRouter();
  return (
    <section className="space-y-5">
      <PageHeader
        title="Estimates"
        description="Create quotes, manage approvals, and convert accepted estimates to projects."
        breadcrumbs={[]}
        icon={<FileText className="size-4" />}
        actions={
          <Button
            className="gap-2 text-sm"
            disabled={!preview}
            onClick={() => router.push("/financial/estimates/new")}
          >
            <Plus className="size-4" /> New Estimate
          </Button>
        }
      />
      {preview && (
        <p role="status" className="text-xs text-muted-foreground">
          Development preview · sample records only. Changes are not saved.
        </p>
      )}
      <EstimateMetrics records={records} pipeline={pipeline} />
      <EstimatesListTable
        records={records}
        onOpen={
          preview
            ? (record) =>
                router.push(
                  `/financial/estimates/${encodeURIComponent(record.id)}`,
                )
            : undefined
        }
      />
    </section>
  );
}
