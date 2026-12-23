"use client";

import { useRouter } from "next/navigation";
import { FilePlus } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import type { ChangeOrderRecord } from "../change-orders.types";
import { ChangeOrdersTable } from "./ChangeOrdersTable";

export function ChangeOrdersView({
  records,
  preview = false,
}: {
  records?: readonly ChangeOrderRecord[];
  preview?: boolean;
}) {
  const router = useRouter();
  return (
    <section className="space-y-5">
      <PageHeader
        title="Change Orders"
        description="Manage scope, price, and schedule changes after estimate approval."
        breadcrumbs={[]}
        icon={<FilePlus className="size-4" />}
      />
      {preview && (
        <p role="status" className="text-xs text-muted-foreground">
          Development preview · sample records only.
        </p>
      )}
      <ChangeOrdersTable
        records={records}
        onOpen={
          records
            ? (record) =>
                router.push(
                  `/financial/change-orders/${encodeURIComponent(record.id)}`,
                )
            : undefined
        }
      />
    </section>
  );
}
